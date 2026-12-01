const BYTES_PER_MB = 1024 * 1024;

export const MAX_FILES = 5;
/**
 * The limit for all files together. Some hosts block requests over 4.5 MB, and
 * next.config.ts sets the same limit. Check both before raising this.
 */
export const MAX_TOTAL_MB = 4;

export const FILE_TYPES: readonly string[] = [
  "image/png",
  "image/jpeg",
  "application/pdf",
];

/** Returns what's wrong with the files, or null if they can be sent. */
export function getFilesError(files: readonly File[]): string | null {
  if (files.length > MAX_FILES) return `You can add up to ${MAX_FILES} files.`;
  if (files.some(({ type }) => !FILE_TYPES.includes(type))) {
    return "Only PNG, JPG and PDF files can be added.";
  }
  if (files.some(({ size }) => size === 0)) {
    return "Empty files can’t be added.";
  }

  const totalBytes = files.reduce((total, { size }) => total + size, 0);
  return totalBytes > MAX_TOTAL_MB * BYTES_PER_MB
    ? `Your files can’t be more than ${MAX_TOTAL_MB} MB in total.`
    : null;
}
