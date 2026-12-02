/* Sign-in and sync settings. Leave both empty to keep the site local-only (no sign-in).
   Fill them in from Supabase: Project Settings > API (see "Sign in and sync" in README.md).
   The publishable (anon) key is meant to be public; the database rules in supabase/setup.sql
   make sure each person can only read and write their own progress. */
window.LT_SYNC_CONFIG = {
  url: 'https://fistbobemljlmtnxzsub.supabase.co',
  key: 'sb_publishable_g8gn3msivpiRb764tdOFgA_It3bFDgr',
  google: false // true once the Google provider is switched on in Supabase (README, "Sign in with Google")
};
