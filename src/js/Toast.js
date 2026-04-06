const toastEl = document.querySelector(".toast");
const toastContentEl = document.getElementById("toast-content");
const toastBtnCloseEl = document.querySelector(".toast-close");

class Toaster {
  constructor() {
    toastBtnCloseEl.addEventListener("click", this.#closeToast);
    this.#closeToastOnEscape();
  }

  toast(contentHtml) {
    toastEl.classList.remove("hidden");
    toastContentEl.innerHTML = "";
    toastContentEl.insertAdjacentHTML("afterbegin", contentHtml);

    setTimeout(
      function () {
        this.#closeToast();
      }.bind(this),
      5000,
    );
  }

  #closeToast() {
    toastEl.classList.add("hidden");
  }

  #closeToastOnEscape() {
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !toastEl.classList.contains("hidden")) {
        closeToast();
      }
    });
  }
}

export const toaster = new Toaster();
