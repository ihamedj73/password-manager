import { storage } from "./storage.js";
import { toaster } from "./Toast.js";

export class Account {
  constructor(name, website, password) {
    this.name = name;
    this.website = website;
    this.password = password;
  }

  static find(name, website) {
    const accountObj = storage.getAccountsFromLocalStorage();
    return accountObj
      .filter((acc) => acc.name === name && acc.website === website)
      .at(0);
  }

  static edit(name, website, password) {
    if (!name || !website || !password) {
      const markup = `
      <div class="toast-success">
        You should fill all fields
      </div>
      `;

      toaster.toast(markup);
      return;
    }

    let accounts = storage.getAccountsFromLocalStorage();
    accounts = accounts.map((acc) => {
      if (acc.name === name && acc.website === website) {
        return { name, website, password };
      }
      return acc;
    });
    storage.saveAccountToLocalStorage(accounts);

    const html = `
      <div class="toast-success">
        The account has been updated
      </div>
      `;

    toaster.toast(html);
  }

  save() {
    if (!this.name || !this.website || !this.password) return;

    const accountObj = Account.find(this.name, this.website);

    // TODO: toast in app just return false or true
    if (accountObj) {
      const html = `
      <div class="toast-warning">
        This account already exists.
      </div>
    `;

      toaster.toast(html);
      return;
    }

    const accounts = storage.getAccountsFromLocalStorage();
    const data = {
      name: this.name,
      website: this.website,
      password: this.password,
    };
    accounts.push(data);

    storage.saveAccountToLocalStorage(accounts);
    // resetFields(); reset in app
    const html = `
      <div class="toast-success">New account added</div>
    `;
    toaster.toast(html);
  }
}
