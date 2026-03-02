/**
 * Formats a Date object to a time string.
 * @param date The date to format
 * @param format '12h' or '24h'
 */
export function formatTime(date: Date, format: '12h' | '24h'): string {
  if (format === '24h') {
    const hh = String(date.getHours()).padStart(2, '0');
    const mm = String(date.getMinutes()).padStart(2, '0');
    return `${hh}:${mm}`;
  }

  let hours = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const period = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12 || 12;
  return `${hours}:${minutes} ${period}`;
}

/**
 * Returns a human-readable countdown string from now to a future date.
 * e.g. "2h 14m" or "45m" or "30s"
 */
export function formatCountdown(targetDate: Date): string {
  const totalSeconds = Math.max(
    0,
    Math.floor((targetDate.getTime() - Date.now()) / 1000),
  );

  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }
  if (minutes > 0) {
    return `${minutes}m ${seconds}s`;
  }
  return `${seconds}s`;
}
