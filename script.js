const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn?.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navLinks?.querySelectorAll("a").forEach(a => {
  a.addEventListener("click", () => navLinks.classList.remove("open"));
});

function openImg(src) {
  document.getElementById("imgBox").style.display = "flex";
  document.getElementById("popupImg").src = src;
}

function closeImg() {
  document.getElementById("imgBox").style.display = "none";
}
