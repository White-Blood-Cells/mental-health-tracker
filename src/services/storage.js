const STORAGE_KEYS = {
  USER: 'mh_user',
  MOODS: 'mh_moods',
  JOURNAL: 'mh_journal',
};

export const storage = {
  getUser: () => {
    const user = localStorage.getItem(STORAGE_KEYS.USER);
    return user ? JSON.parse(user) : null;
  },
  setUser: (user) => {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  },
  removeUser: () => {
    localStorage.removeItem(STORAGE_KEYS.USER);
  },
  getMoods: () => {
    const moods = localStorage.getItem(STORAGE_KEYS.MOODS);
    return moods ? JSON.parse(moods) : [];
  },
  addMood: (mood) => {
    const moods = storage.getMoods();
    moods.push({ ...mood, id: Date.now(), date: new Date().toISOString() });
    localStorage.setItem(STORAGE_KEYS.MOODS, JSON.stringify(moods));
  },
  getJournal: () => {
    const entries = localStorage.getItem(STORAGE_KEYS.JOURNAL);
    return entries ? JSON.parse(entries) : [];
  },
  addJournalEntry: (entry) => {
    const entries = storage.getJournal();
    entries.push({ ...entry, id: Date.now(), date: new Date().toISOString() });
    localStorage.setItem(STORAGE_KEYS.JOURNAL, JSON.stringify(entries));
  },
};
