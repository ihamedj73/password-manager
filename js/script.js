"use strict";

// 1. get form data
// 2. check is searching or creating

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

    let isNum = false;
    for (const num of numbers) {
      if (passList.includes(num)) {
        isNum = true;
        break;
      }
    }

    let isEsChar = false;
    for (const esChar of esChars) {
      if (passList.includes(esChar)) {
        isEsChar = true;
        break;
      }
    }

    let isLower = false;
    for (const lowerChar of lowerStr) {
      if (passList.includes(lowerChar)) {
        isLower = true;
        break;
      }
    }

    let isUpper = false;
    for (const upperChar of upperStr) {
      if (passList.includes(upperChar)) {
        isUpper = true;
        break;
      }
    }
    if (isNum && isEsChar && isLower && isUpper) {
      break;
    } else {
      passList = [];
    }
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
}

const searchAccount = function () {
  const account = accountEl.value;
  const website = websiteEl.value;

  if (!account || !website) return;

  const secrets = getSecrets();
  const secret = secrets
    .filter((sec) => sec.account === account && sec.website === website)
    .at(0);

  console.log(secrets);
  console.log(secret);

  if (secret) {
    navigator.clipboard.writeText(secret.password);
    toastEl.classList.remove("hidden");
    document.getElementById("account-info").textContent = secret.account;
    document.getElementById("website-info").textContent = secret.website;
    document.getElementById("password-info").textContent = secret.password;
  } else {
    alert("The Account you looking for doesn't exist.");
  }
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

btnToastClose.addEventListener("click", function () {
  toastEl.classList.add("hidden");
});

btnPass.addEventListener("click", function () {
  passwordEl.type = passwordEl.type === "password" ? "text" : "password";
});
