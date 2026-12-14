// A checkpoint belongs to this origin and is separate from the permanent codex.
const storageKey = 'midnight-gamble.active-run.v1';

function isRun(state) {
  return state?.scene === 'game' && !state.ending &&
    ['male', 'female'].includes(state.config?.playerGender) &&
    ['casual', 'standard', 'hardcore', 'endless'].includes(state.config?.difficulty) &&
    Number.isInteger(state.dayOffset) && state.dayOffset >= 0 &&
    typeof state.dateISO === 'string' && state.items &&
    ['history', 'pendingSignals', 'activeInfections'].every(key => Array.isArray(state[key])) &&
    ((state.currentPartner === null && (state.pendingEndlessCheckup ||
      (state.invitations?.length === 2 && state.invitations.every(item => item?.partner?.personaId && Array.isArray(item.partner.actions))))) ||
      (state.currentPartner && ['actions', 'clues', 'photos'].every(key => Array.isArray(state.currentPartner[key]))));
}

export function openRunSave() {
  let previous = null;
  let initial = null;
  try {
    previous = localStorage.getItem(storageKey);
    const snapshot = JSON.parse(previous);
    if (snapshot?.version === 1 && isRun(snapshot.run)) initial = snapshot;
  } catch {
    // The game can still start when storage is disabled or an old save is damaged.
  }

  return {
    initial,
    write(snapshot) {
      try {
        if (localStorage.getItem(storageKey) !== previous) return 'conflict';
        const next = snapshot ? JSON.stringify({version: 1, ...snapshot}) : null;
        if (next !== previous) {
          if (next === null) localStorage.removeItem(storageKey);
          else localStorage.setItem(storageKey, next);
          previous = next;
        }
        return null;
      } catch {
        return 'unavailable';
      }
    }
  };
}
