import { Account } from "./Account.js";
import { copyToClipboard, randomPasswordChars } from "./helpers.js";
import { toaster } from "./Toast.js";

const tabsContainerEl = document.querySelector(".tabs");

// Create form Elements
const formCreateEl = document.querySelector(".form--create");
const nameCreateEl = document.getElementById("name_create");
const webCreateEl = document.getElementById("website_create");
const passCreateEl = document.getElementById("password_create");
const togglePassCreateEl = document.getElementById("create-toggle-pass");
const genPassCreateEl = document.getElementById("create-gen-pass");
const btnCreateAccount = document.getElementById("btn-create-account");

// Get edit form Elements
const formGetEditEl = document.querySelector(".form--get-edit");
const nameGetEditEl = document.getElementById("name_get_edit");
const websiteGetEditEl = document.getElementById("website_get_edit");
const passEditContainerEl = document.getElementById("edit-pass-container");
const passEditEl = document.getElementById("password_edit");
const btnTogglePassEditEl = document.getElementById("edit-toggle-pass");
const btnGenPassEditEl = document.getElementById("edit-gen-pass");
const btnGetAccount = document.getElementById("btn-get-account");
const btnsEditContainer = document.querySelector(".buttons-edit");
const btnCopyPassword = document.getElementById("btn-copy-password");
const btnEditAccount = document.getElementById("btn-edit-account");

export class App {
  #currentForm = formCreateEl;

  constructor() {
    this.#addHandlerTabs();
    this.#listenEvents();
  }

  #addHandlerTabs() {
    tabsContainerEl.addEventListener(
      "click",
      function (e) {
        const btn = e.target;
        // check clicked target is tab button
        if (btn !== e.currentTarget) {
          // activate clicked tab button
          [...tabsContainerEl.children].forEach((btn) =>
            btn.classList.remove("tab--active"),
          );
          btn.classList.add("tab--active");

          // Change current form
          const choseForm = document.querySelector(
            `.form--${btn.dataset.action}`,
          );
          if (choseForm !== this.#currentForm) {
            this.#currentForm = choseForm;
            const forms = [formCreateEl, formGetEditEl];
            forms.forEach((formEl) => formEl.classList.remove("form--show"));
            this.#currentForm.classList.add("form--show");
          }
        }
      }.bind(this),
    );
  }

  #genPass(e, passEl) {
    e.preventDefault();
    passEl.value = randomPasswordChars();
  }

  #togglePasswordType(e, passEl) {
    e.preventDefault();
    passEl.type = passEl.type === "password" ? "text" : "password";
    e.currentTarget.textContent = passEl.type === "password" ? "🔒" : "🔓";
  }

  #resetFields(nameEl, websiteEl, pasEl) {
    nameEl.value = websiteEl.value = "";
    if (pasEl) pasEl.value = "";
  }

  #createNewAccount() {
    const newAccount = new Account(
      nameCreateEl.value,
      webCreateEl.value,
      passCreateEl.value,
    );
    newAccount.save();
    this.#resetFields(nameCreateEl, webCreateEl, passCreateEl);
  }

  #retrieveAccount(e) {
    e.preventDefault();
    const account = Account.find(nameGetEditEl.value, websiteGetEditEl.value);
    if (account) {
      copyToClipboard(account.password);

      // success message
      const markup = `
        <div class="toast-success">
          Your password is copied in your clipboard 😃
        </div>
      `;
      toaster.toast(markup);

      // Show password fields and edit, copy buttons
      passEditContainerEl.classList.remove("pass-hidden");
      btnsEditContainer.classList.remove("hide-buttons");
      // Fill password filed with founded account password
      passEditEl.value = account.password;
      // set password to password copy button
      btnCopyPassword.setAttribute("data-pass", account.password);
      // hide get account button
      btnGetAccount.classList.add("hide-get-btn");
    } else {
      // warning message
      const markup = `
        <div class="toast-warning">
          The account you looking for doesn't exist ☹️
        </div>
      `;
      toaster.toast(markup);

      this.#resetFields(nameGetEditEl, websiteGetEditEl);
    }
  }

  #copyPassword(e) {
    e.preventDefault();
    copyToClipboard(btnCopyPassword.dataset.pass);

    // success message
    const markup = `
        <div class="toast-success">
          The password copied in your clipboard
        </div>
      `;
    toaster.toast(markup);
  }

  #editAccount(e) {
    e.preventDefault();
    // Edit account
    Account.edit(nameGetEditEl.value, websiteGetEditEl.value, passEditEl.value);
    // rest fields
    this.#resetFields(nameGetEditEl, websiteGetEditEl, passEditEl);
    // Hide password field and copy/edit buttons
    passEditContainerEl.classList.add("pass-hidden");
    btnsEditContainer.classList.add("hide-buttons");
    // Show get account button
    btnGetAccount.classList.remove("hide-get-btn");
  }

  #listenEvents() {
    genPassCreateEl.addEventListener(
      "click",
      function (e) {
        this.#genPass(e, passCreateEl);
      }.bind(this),
    );

    togglePassCreateEl.addEventListener(
      "click",
      function (e) {
        this.#togglePasswordType(e, passCreateEl);
      }.bind(this),
    );

    btnCreateAccount.addEventListener(
      "click",
      function (e) {
        e.preventDefault();
        this.#createNewAccount();
      }.bind(this),
    );

    btnGetAccount.addEventListener("click", this.#retrieveAccount.bind(this));

    btnGenPassEditEl.addEventListener(
      "click",
      function (e) {
        this.#genPass(e, passEditEl);
      }.bind(this),
    );

    btnTogglePassEditEl.addEventListener(
      "click",
      function (e) {
        this.#togglePasswordType(e, passEditEl);
      }.bind(this),
    );
    btnCopyPassword.addEventListener("click", this.#copyPassword);

    btnEditAccount.addEventListener("click", this.#editAccount.bind(this));
  }
}
