/**
 * In-memory opening unlock flag.
 * - Persists across client-side TanStack Router navigation between /, /memories, and /messages.
 * - Resets automatically on full browser refresh so refreshing always starts on the PIN screen.
 */
let unlockedInMemory = false;

export function isSiteUnlocked(): boolean {
  return unlockedInMemory;
}

export function setSiteUnlocked(unlocked: boolean): void {
  unlockedInMemory = unlocked;
}
