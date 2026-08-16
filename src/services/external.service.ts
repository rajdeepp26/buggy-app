// Simulate an external API call that returns an unexpected shape
export async function fetchExternalItems(): Promise<any> {
  // Simulate an OK=false response (downstream service failure)
  return Promise.resolve({ ok: false, data: {} });
}
