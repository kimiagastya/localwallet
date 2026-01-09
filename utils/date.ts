// Utility functions untuk tanggal

const MONTHS_ID = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
];

const MONTHS_SHORT_ID = [
  'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
  'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'
];

const DAYS_ID = [
  'Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'
];

/**
 * Get current date in ISO format (YYYY-MM-DD)
 */
export function getCurrentDate(): string {
  return new Date().toISOString().split('T')[0];
}

/**
 * Get current datetime in ISO format
 */
export function getCurrentDateTime(): string {
  return new Date().toISOString();
}

/**
 * Format date ke format Indonesia
 * @param dateString - ISO date string
 * @param format - 'short' | 'long' | 'full'
 * @returns Formatted date string
 */
export function formatDateID(dateString: string, format: 'short' | 'long' | 'full' = 'short'): string {
  const date = new Date(dateString);
  const day = date.getDate();
  const month = date.getMonth();
  const year = date.getFullYear();
  const dayName = DAYS_ID[date.getDay()];
  
  switch (format) {
    case 'short':
      return `${day} ${MONTHS_SHORT_ID[month]}`;
    case 'long':
      return `${day} ${MONTHS_ID[month]} ${year}`;
    case 'full':
      return `${dayName}, ${day} ${MONTHS_ID[month]} ${year}`;
    default:
      return `${day} ${MONTHS_SHORT_ID[month]}`;
  }
}

/**
 * Get month name in Indonesian
 */
export function getMonthName(month: number, short: boolean = false): string {
  return short ? MONTHS_SHORT_ID[month] : MONTHS_ID[month];
}

/**
 * Get first day of month
 */
export function getFirstDayOfMonth(year: number, month: number): string {
  return new Date(year, month, 1).toISOString().split('T')[0];
}

/**
 * Get last day of month
 */
export function getLastDayOfMonth(year: number, month: number): string {
  return new Date(year, month + 1, 0).toISOString().split('T')[0];
}

/**
 * Get current month and year
 */
export function getCurrentMonthYear(): { month: number; year: number } {
  const now = new Date();
  return {
    month: now.getMonth(),
    year: now.getFullYear()
  };
}

/**
 * Check if date is today
 */
export function isToday(dateString: string): boolean {
  const today = getCurrentDate();
  return dateString.split('T')[0] === today;
}

/**
 * Check if date is yesterday
 */
export function isYesterday(dateString: string): boolean {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toISOString().split('T')[0];
  return dateString.split('T')[0] === yesterdayStr;
}

/**
 * Get relative date text
 */
export function getRelativeDateText(dateString: string): string {
  if (isToday(dateString)) return 'Hari ini';
  if (isYesterday(dateString)) return 'Kemarin';
  return formatDateID(dateString, 'short');
}

/**
 * Generate array of months for picker
 */
export function generateMonthOptions(startYear: number = 2020): Array<{ label: string; month: number; year: number }> {
  const options: Array<{ label: string; month: number; year: number }> = [];
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth();
  
  for (let year = currentYear; year >= startYear; year--) {
    const endMonth = year === currentYear ? currentMonth : 11;
    for (let month = endMonth; month >= 0; month--) {
      options.push({
        label: `${MONTHS_ID[month]} ${year}`,
        month,
        year
      });
    }
  }
  
  return options;
}
