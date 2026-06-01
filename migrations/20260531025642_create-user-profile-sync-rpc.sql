CREATE OR REPLACE FUNCTION public.sync_current_user_profile(
  profile_name TEXT DEFAULT NULL,
  profile_avatar_url TEXT DEFAULT NULL,
  profile_providers TEXT[] DEFAULT '{}'
)
RETURNS public.users
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, auth
AS $$
DECLARE
  current_user_id UUID := auth.uid();
  current_user_email TEXT;
  synced_user public.users;
BEGIN
  IF current_user_id IS NULL THEN
    RAISE EXCEPTION 'Not authenticated';
  END IF;

  SELECT LOWER(email)
  INTO current_user_email
  FROM auth.users
  WHERE id = current_user_id;

  IF current_user_email IS NULL THEN
    RAISE EXCEPTION 'Auth user not found';
  END IF;

  INSERT INTO public.users (
    id,
    email,
    name,
    avatar_url,
    providers,
    last_sign_in_at
  )
  VALUES (
    current_user_id,
    current_user_email,
    NULLIF(profile_name, ''),
    NULLIF(profile_avatar_url, ''),
    COALESCE(profile_providers, '{}'),
    NOW()
  )
  ON CONFLICT (id) DO UPDATE SET
    email = EXCLUDED.email,
    name = COALESCE(EXCLUDED.name, public.users.name),
    avatar_url = COALESCE(EXCLUDED.avatar_url, public.users.avatar_url),
    providers = CASE
      WHEN cardinality(EXCLUDED.providers) > 0 THEN EXCLUDED.providers
      ELSE public.users.providers
    END,
    last_sign_in_at = NOW(),
    updated_at = NOW()
  RETURNING *
  INTO synced_user;

  RETURN synced_user;
END;
$$;

GRANT EXECUTE ON FUNCTION public.sync_current_user_profile(TEXT, TEXT, TEXT[]) TO authenticated;

INSERT INTO public.users (
  id,
  email,
  name,
  avatar_url,
  providers,
  last_sign_in_at,
  created_at,
  updated_at
)
SELECT
  auth.users.id,
  LOWER(auth.users.email),
  NULLIF(COALESCE(auth.users.profile->>'name', auth.users.metadata->>'name'), ''),
  NULLIF(COALESCE(auth.users.profile->>'avatar_url', auth.users.metadata->>'avatar_url'), ''),
  CASE
    WHEN auth.users.metadata ? 'provider' THEN ARRAY[auth.users.metadata->>'provider']
    WHEN auth.users.metadata ? 'providers' AND jsonb_typeof(auth.users.metadata->'providers') = 'array'
      THEN ARRAY(SELECT jsonb_array_elements_text(auth.users.metadata->'providers'))
    ELSE '{}'
  END,
  NOW(),
  COALESCE(auth.users.created_at, NOW()),
  NOW()
FROM auth.users
WHERE auth.users.email IS NOT NULL
ON CONFLICT (id) DO UPDATE SET
  email = EXCLUDED.email,
  name = COALESCE(EXCLUDED.name, public.users.name),
  avatar_url = COALESCE(EXCLUDED.avatar_url, public.users.avatar_url),
  providers = CASE
    WHEN cardinality(EXCLUDED.providers) > 0 THEN EXCLUDED.providers
    ELSE public.users.providers
  END,
  last_sign_in_at = NOW(),
  updated_at = NOW();
