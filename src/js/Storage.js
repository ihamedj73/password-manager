import { localStorageKey } from "./config.js";

class Storage {
  saveAccountToLocalStorage(accounts) {
    localStorage.setItem(localStorageKey, JSON.stringify(accounts));
  }

  getAccountsFromLocalStorage() {
    return JSON.parse(localStorage.getItem(localStorageKey)) ?? [];
  }
}

export const storage = new Storage();
