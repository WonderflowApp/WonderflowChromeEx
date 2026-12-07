import { supabase } from './supabase';

// Handles the OAuth redirect landing on this extension page. Supabase returns
// the tokens in the URL fragment, which we parse manually because the default
// URL detection is unreliable on chrome-extension:// pages.
export async function handleOAuthRedirect(): Promise<
  'none' | 'signed-in' | 'error'
> {
  const hash = window.location.hash || '';
  if (!hash.includes('access_token') && !hash.includes('error')) {
    return 'none';
  }

  const params = new URLSearchParams(hash.startsWith('#') ? hash.slice(1) : hash);
  const accessToken = params.get('access_token');
  const refreshToken = params.get('refresh_token');

  if (accessToken && refreshToken) {
    const { error } = await supabase.auth.setSession({
      access_token: accessToken,
      refresh_token: refreshToken,
    });

    window.history.replaceState(null, '', window.location.pathname);
    return error ? 'error' : 'signed-in';
  }

  window.history.replaceState(null, '', window.location.pathname);
  return 'error';
}
