// The short name shown for a source link, for example
// "https://www.lapor.go.id/faq" becomes "lapor.go.id". The link itself keeps the full URL.
// A value that is not a valid URL is shown as it is.
export function sourceDomain(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}
