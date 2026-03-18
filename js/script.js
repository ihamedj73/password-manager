"use strict";

// SELECTORS
const formEl = document.querySelector("form");
const accountEl = document.getElementById("account");
const websiteEl = document.getElementById("website");
const passwordEl = document.getElementById("password");
const btnSearch = document.getElementById("search");
const btnPass = document.querySelector(".btn-pass");
const btnGenPass = document.getElementById("generate-password");
const btnSaveAccount = document.getElementById("save-account");
const toastEl = document.querySelector(".toast");
const toastContentEl = document.getElementById("toast-content");
const btnToastClose = document.querySelector(".toast-close");

// functions

const generatePassword = function () {
  const numbers = "123456789".split("");
  const esChars = "!#$%&()*+".split("");
  const lowerStr = "abcdefghijklmnopqrstuvwxyz".split("");
  const upperStr = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  const allChars = upperStr.concat(numbers, esChars, lowerStr);

  let passList = [];
  while (true) {
    for (let i = 0; i <= 12; i++) {
      const randomNumber = Math.trunc(Math.random() * allChars.length);
      passList.push(allChars[randomNumber]);
    }

    // check there is at least one number in passList
    let isNum = numbers.some((num) => passList.includes(num));

    // Check there is at leas one especial character in PassList
    let isEsChar = esChars.some((char) => passList.includes(char));

    // Check there is at leas one loser character in PassList
    let isLower = lowerStr.some((char) => passList.includes(char));

    // Check there is at leas one upper character in PassList
    let isUpper = upperStr.some((char) => passList.includes(char));

    if (isNum && isEsChar && isLower && isUpper) break;
    else passList = [];
  }

  return passList.join("");
};

const getSecrets = function () {
  return JSON.parse(localStorage.getItem("secrets")) ?? [];
};

const setSecrets = function (secrets) {
  localStorage.setItem("secrets", JSON.stringify(secrets));
};

const resetFields = function () {
  accountEl.value = "";
  websiteEl.value = "";
  passwordEl.value = "";
};

function handleSaveAccount() {
  const account = accountEl.value;
  const website = websiteEl.value;
  const password = passwordEl.value;

  if (!account || !website || !password) return;

  const data = { account, website, password };

  // Save temporary in LocalStorage
  const secrets = getSecrets();
  secrets.push(data);
  setSecrets(secrets);
  resetFields();
  const html = `
    <div class="toast-success">New account added</div>
  `;
  toast(html);
}

const searchAccount = function () {
  const account = accountEl.value;
  const website = websiteEl.value;

  if (!account || !website) return;

  const secrets = getSecrets();
  const secret = secrets
    .filter((sec) => sec.account === account && sec.website === website)
    .at(0);

  if (secret) {
    navigator.clipboard.writeText(secret.password);
    const html = `
      <ul class="account-list">
        <li class="account-list-item">
          <span>Account</span> <span id="account-info">${secret.account}</span>
        </li>
        <li class="account-list-item">
          <span>Website</span> <span id="website-info">${secret.website}</span>
        </li>
        <li class="account-list-item">
          <span>password</span> <span id="password-info">${secret.password}</span>
        </li>
      </ul>
    `;
    toast(html);
  } else {
    const html = `
      <div class="toast-warning">
        The Account you looking for doesn't exist.
      </div>
    `;
    toast(html);
  }
};

const toast = function (contentHtml) {
  toastEl.classList.remove("hidden");
  toastContentEl.innerHTML = "";
  toastContentEl.insertAdjacentHTML("afterbegin", contentHtml);

  setTimeout(function () {
    closeToast();
  }, 5000);
};

const closeToast = function () {
  toastEl.classList.add("hidden");
};

// EVENT LISTENERS
formEl.addEventListener("submit", function (e) {
  e.preventDefault();
});

btnGenPass.addEventListener("click", function () {
  passwordEl.value = generatePassword();
});

btnSaveAccount.addEventListener("click", function () {
  handleSaveAccount();
});

btnSearch.addEventListener("click", function () {
  searchAccount();
});

btnToastClose.addEventListener("click", closeToast);

btnPass.addEventListener("click", function () {
  passwordEl.type = passwordEl.type === "password" ? "text" : "password";
});

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && !toastEl.classList.contains("hidden")) {
    closeToast();
  }
});
