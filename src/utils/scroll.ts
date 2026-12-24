const STICKY_HEADER_HEIGHT = 80;

/**
 * Cuộn tới phần chi tiết sau khi chọn một mục, vì phần này nằm dưới danh sách.
 * Không cuộn khi đầu phần chi tiết đã nằm trong nửa trên màn hình.
 */
export function revealDetail(element: HTMLElement | null): void {
  if (!element) return;
  // Chờ React vẽ xong nội dung mới
  requestAnimationFrame(() => {
    const { top } = element.getBoundingClientRect();
    if (top >= 0 && top < window.innerHeight / 2) return;
    window.scrollTo({ top: window.scrollY + top - STICKY_HEADER_HEIGHT, behavior: 'smooth' });
  });
}
