// Toggle sidebar on mobile
const sidebar = document.getElementById("sidebar");
const sidebarBackdrop = document.getElementById("sidebar-backdrop");
const mobileMenuButton = document.getElementById("mobile-menu-button");

mobileMenuButton.addEventListener("click", () => {
  sidebar.classList.toggle("-translate-x-full");
  sidebarBackdrop.classList.toggle("hidden");
});

sidebarBackdrop.addEventListener("click", () => {
  sidebar.classList.add("-translate-x-full");
  sidebarBackdrop.classList.add("hidden");
});



