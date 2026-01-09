// Utility functions untuk format mata uang Rupiah

/**
 * Format angka ke format Rupiah Indonesia
 * @param amount - Jumlah yang akan diformat
 * @param showSymbol - Tampilkan simbol Rp atau tidak
 * @returns String format Rupiah (contoh: "Rp 1.500.000")
 */
export function formatRupiah(amount: number, showSymbol: boolean = true): string {
  const formatted = Math.abs(amount)
    .toFixed(0)
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  
  const prefix = amount < 0 ? '-' : '';
  const symbol = showSymbol ? 'Rp ' : '';
  
  return `${prefix}${symbol}${formatted}`;
}

/**
 * Parse string angka ke number (menghapus separator)
 * @param value - String angka dengan separator
 * @returns Number value
 */
export function parseRupiahToNumber(value: string): number {
  // Hapus semua karakter kecuali angka dan minus
  const cleaned = value.replace(/[^\d-]/g, '');
  return parseInt(cleaned, 10) || 0;
}

/**
 * Format input untuk display saat user mengetik
 * @param value - String angka mentah
 * @returns String dengan separator ribuan
 */
export function formatInputRupiah(value: string): string {
  // Hapus semua non-digit
  const digits = value.replace(/\D/g, '');
  
  if (!digits) return '';
  
  // Tambah separator ribuan
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

/**
 * Format untuk tampilan singkat (K, M, B)
 * @param amount - Jumlah yang akan diformat
 * @returns String format singkat (contoh: "1,5jt")
 */
export function formatRupiahShort(amount: number): string {
  const abs = Math.abs(amount);
  const prefix = amount < 0 ? '-' : '';
  
  if (abs >= 1000000000) {
    return `${prefix}Rp ${(abs / 1000000000).toFixed(1)}M`;
  }
  if (abs >= 1000000) {
    return `${prefix}Rp ${(abs / 1000000).toFixed(1)}jt`;
  }
  if (abs >= 1000) {
    return `${prefix}Rp ${(abs / 1000).toFixed(0)}rb`;
  }
  return `${prefix}Rp ${abs}`;
}
