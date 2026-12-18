export function getResponsiveSrcSet(webpUrl) {
  if (!webpUrl || typeof webpUrl !== 'string' || !webpUrl.endsWith('.webp')) {
    return undefined;
  }
  const smallUrl = encodeURI(`${webpUrl.slice(0, -5)}-640w.webp`);
  const largeUrl = encodeURI(webpUrl);
  return `${smallUrl} 640w, ${largeUrl} 1280w`;
}
