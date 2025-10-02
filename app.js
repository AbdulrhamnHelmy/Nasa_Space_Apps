// عناصر DOM
const mobileBtn = document.getElementById("mobile-btn");
const mobileMenu = document.getElementById("mobile-menu");
const yearEl = document.getElementById("year");
const modal = document.getElementById("modal");
const openModalBtn = document.getElementById("open-modal");
const closeModalBtn = document.getElementById("close-modal");

const menuBtn = document.getElementById("menuToggle");
const menuList = document.getElementById("menuList");

menuBtn.addEventListener("click", () => {
  menuList.classList.toggle("show");
});

mobileBtn?.addEventListener("click", () => {
  if (mobileMenu.style.display === "flex") {
    mobileMenu.style.display = "none";
  } else {
    mobileMenu.style.display = "flex";
  }
});

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

openModalBtn?.addEventListener("click", () => {
  modal.style.display = "flex";
});

closeModalBtn?.addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});

document.getElementById("year").textContent = new Date().getFullYear();
