export function getProjectThumbnailUrl(seed: string) {
  return `https://api.dicebear.com/11.x/identicon/svg?seed=${encodeURIComponent(seed)}`;
}
