import { endpoint, preloader, logout } from "../dependency/utils.js";
import { userTable } from "../dependency/template.js";

const root = document.getElementById("app");

window.addEventListener("DOMContentLoaded", () => {
  preloader.style.display = "flex";
  const task = async () => {
    await fetch(new URL(endpoint + "user/index"), {
      credentials: "include",
      method: "GET",
      headers: {
        Accept: "application/json",
        "X-Requested-With": "XMLHttpRequest",
      },
    })
      .then((response) => {
        if (!response.ok) {
          window.location = window.location.origin + "/pages/guest/login.html";
          throw new Error("Network response was not ok ");
        }
        return response.json();
      })
      .then((data) => {
        const task = data.data;
        preloader.style.display = "none";
        if (task.length > 0) {
          task.forEach((row) => {
            root.appendChild(
              userTable(row.id, row.title, row.description, row.created_at)
            );
          });
        } else {
          let row = document.createElement("tr");
          let cell = document.createElement("td");
          cell.setAttribute("colspan", "5");
          cell.classList.add(
            "text-center",
            "p-4",
            "text-gray-500",
            "font-semibold"
          );
          cell.textContent = "No task found";
          row.appendChild(cell);
          root.appendChild(cell);
        }
      })
      .catch((error) => {
        console.error("Error:", error);
        preloader.style.display = "none";
        window.location = window.location.origin + "/pages/guest/login.html";
      });
  };

  task();
});

document.getElementById("logout").addEventListener("click", function () {
  logout('user/logout');
  setTimeout(() => {
    window.location = window.location.origin + "/pages/guest/login.html";
  }, 1000);
});
