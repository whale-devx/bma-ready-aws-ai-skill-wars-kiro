import type { Draft } from "./draft";

/**
 * Lets only the newest request change the screen. `begin` returns a ticket; a reply may be
 * applied only while `isLatest(ticket)` holds. `invalidate` makes every pending reply stale.
 */
export function createLatestGate() {
  let current = 0;
  return {
    begin: () => ++current,
    isLatest: (ticket: number) => ticket === current,
    invalidate: () => {
      current++;
    },
  };
}

/** Checklist picks belong to the facts they were made for. Drops them when the facts change. */
export function clearStalePicks(draft: Draft): Draft {
  return Object.keys(draft.declarations).length === 0 ? draft : { ...draft, declarations: {} };
}
