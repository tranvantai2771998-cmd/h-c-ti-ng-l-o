/** Đường dẫn tới một hình trong public/emoji. */
export function emojiUrl(name: string): string {
  return `${import.meta.env.BASE_URL}emoji/${name}.svg`;
}
