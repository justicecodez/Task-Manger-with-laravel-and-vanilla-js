import {
  endpoint,
  preloader,
  successfulSubmit,
  failedSubmit,
  getCookieValue,
} from "../dependency/utils.js";

const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  preloader.style.display = "flex";

  const formData = new FormData(registerForm);

  try {
    // 1️⃣ Get CSRF cookie
    await fetch("http://127.0.0.1:8000/sanctum/csrf-cookie", {
      method: "GET",
      credentials: "include",
    });

    // 2️⃣ Get CSRF token from cookie
    const xsrfToken = getCookieValue("XSRF-TOKEN");

    // 3️⃣ Send registration request
    const response = await fetch(endpoint + "register", {
      method: "POST",
      body: formData,
      credentials: "include",
      headers: {
        "X-Requested-With": "XMLHttpRequest",
        "X-XSRF-TOKEN": xsrfToken,
      },
    });

    const data = await response.json();

    preloader.style.display = "none";

    if (response.ok && data.result === "success") {
      successfulSubmit(data.message);
      setTimeout(() => {
        window.location.href = "./login.html";
      }, 2000);
    } else {
      failedSubmit(data);
    }
  } catch (error) {
    console.error("Registration Error:", error);
    preloader.style.display = "none";
    failedSubmit({ message: "Something went wrong. Please try again." });
  }
});
