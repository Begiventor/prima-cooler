export function createServiceOrderMessage(
  type: string,
  complaint: string,
): string {
  return `Halo Prima Cooler, saya ingin service ${type}. Keluhan: ${complaint}.`;
}
