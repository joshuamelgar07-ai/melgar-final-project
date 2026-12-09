// 1) Keep section headings visible below the sticky header.
//    The header is taller on phones (nav wraps), so we measure it.
const header = document.querySelector(".site-header");

function updateHeaderHeight() {
  document.documentElement.style.setProperty("--header-h", header.offsetHeight + "px");
}
updateHeaderHeight();
window.addEventListener("resize", updateHeaderHeight);
window.addEventListener("load", updateHeaderHeight);

// 2) Highlight the nav link of the section you're viewing.
const navLinks = document.querySelectorAll(".nav a");
const sections = document.querySelectorAll("main section[id]");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
        });
      }
    });
  },
  { rootMargin: "-35% 0px -55% 0px" }
);
sections.forEach((section) => observer.observe(section));

// 3) If a photo is missing, show a friendly placeholder instead of a broken image.
document.querySelectorAll("img").forEach((img) => {
  const showPlaceholder = () => {
    const box = img.closest(".photo");
    if (!box) return;
    box.classList.add("placeholder");
    box.dataset.label = "Add photo: " + img.getAttribute("src");
    img.style.display = "none";
  };
  img.addEventListener("error", showPlaceholder);
  if (img.complete && img.naturalWidth === 0) showPlaceholder();
});

// 4) Auto-update the footer year.
document.getElementById("year").textContent = new Date().getFullYear();