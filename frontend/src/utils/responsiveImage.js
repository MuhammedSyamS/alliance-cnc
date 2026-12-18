export function getResponsiveSrcSet(webpUrl) {
  if (!webpUrl || typeof webpUrl !== 'string' || !webpUrl.endsWith('.webp')) {
    return undefined;
  }
  const smallUrl = `${webpUrl.slice(0, -5)}-640w.webp`;
  return `${smallUrl} 640w, ${webpUrl} 1280w`;
}
