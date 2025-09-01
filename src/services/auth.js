export function getAuthToken() {
  try { return localStorage.getItem('secorb_token') || '' } catch { return '' }
}
