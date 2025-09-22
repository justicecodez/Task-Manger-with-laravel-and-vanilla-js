// Modal functionality
// Get modal and button elements
const modal = document.getElementById("modalBackdrop");
const openModalBtn = document.getElementById("openModal");
const closeModalBtn = document.getElementById("closeModal");


// Function to open modal
function openModal() {
  modal.classList.add("active");
}

// Function to close modal
function closeModal() {
  modal.classList.remove("active");
  document.body.style.overflow = "auto"; // Enable scrolling
}

// Event listeners
openModalBtn.addEventListener("click", openModal);
closeModalBtn.addEventListener("click", closeModal);

// Close modal when clicking outside of modal content
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    closeModal();
  }
});

// Close modal with Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("active")) {
    closeModal();
  }
});
