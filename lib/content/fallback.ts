export async function withContentSnapshot<T>(
  label: string,
  readLive: () => Promise<T>,
  readSnapshot: () => T,
): Promise<T> {
  try {
    return await readLive();
  } catch (error) {
    console.error(`[content-snapshot] Supabase gagal untuk ${label}; memakai snapshot lokal.`, error);
    return readSnapshot();
  }
}
