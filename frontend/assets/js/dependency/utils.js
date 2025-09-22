export const endpoint = "http://127.0.0.1:8000/api/";
export const app_url = "http://127.0.0.1:8000";
export const preloader = document.getElementById("preloader");
export const alertTw = document.getElementById("alert");
export const alertText = document.querySelector(".alert-text");

export function successfulSubmit(text = "Login successful! Redirecting...") {
  replaceClasses(
    alertTw,
    ["bg-red-50", "text-red-800"],
    ["bg-green-50", "text-green-800"]
  );
  alertText.innerText = text;
  alertTw.style.display = "block";
}

export function failedSubmit(response) {
  preloader.style.display = "none";
  replaceClasses(
    alertTw,
    ["bg-green-50", "text-green-800"],
    ["bg-red-50", "text-red-800"]
  );
  let msg = response.message;
  alertText.innerText = msg.split(".")[0];
  alertTw.style.display = "block";
}

export function replaceClasses(element, classesToRemove, classesToAdd) {
  element.classList.remove(...classesToRemove);
  element.classList.add(...classesToAdd);
}

export function getCookieValue(name) {
  return document.cookie.split('; ').reduce((r, v) => {
    const parts = v.split('=');
    return parts[0] === name ? decodeURIComponent(parts.slice(1).join('=')) : r;
  }, '');
}

export function deleteTask(event) {
    let id=event.currentTarget.dataset.id
    preloader.style.display='flex';
    const csrfToken = getCookieValue('XSRF-TOKEN');
    fetch(new URL(endpoint+`admin/tasks/${id}`),{
        method: 'DELETE',
        credentials: 'include',
        headers: {
            'X-Requested-With': 'XMLHttpRequest',
            'X-XSRF-TOKEN': csrfToken
        },
    }).then(response => {
      if (!response.ok) {
          throw new Error('Network response was not ok ');
      }
      return response.json();
    }).then(data => {
      if (data.result === "success") {
        successfulSubmit("Task deleted successfully!");
        setTimeout(() => {
            window.location.reload();
        }, 1500);
      }else{
        failedSubmit(data);
      }
  })
}

export function deleteTaskList(event) {
    let id=event.currentTarget.dataset.id
    preloader.style.display='flex';
    const csrfToken = getCookieValue('XSRF-TOKEN');
    fetch(new URL(endpoint+`user/tasklist/${id}`),{
        method: 'DELETE',
        credentials: 'include',
        headers: {
            'X-Requested-With': 'XMLHttpRequest',
            'X-XSRF-TOKEN': csrfToken
        },
    }).then(response => {
      if (!response.ok) {
          throw new Error('Network response was not ok ');
      }
      return response.json();
    }).then(data => {
      if (data.result == "success") {
        alert("Task deleted successfully!");
        setTimeout(() => {
            window.location.reload();
        }, 1000);
      }else{
        failedSubmit(data);
      }
  })
}

export function logout(path){
  preloader.style.display='flex';
  const csrfToken = getCookieValue('XSRF-TOKEN');
  fetch(new URL(endpoint+path),{
    method: "POST",
    credentials: 'include',
    headers: {
        'X-Requested-With': 'XMLHttpRequest',
        'X-XSRF-TOKEN': csrfToken
    },
    body: JSON.stringify('')
  }).then(response => {
      if (!response.ok) {
          throw new Error('Network response was not ok ');
      }
      return response.json();
  })
  .then(data => {
      if (data.result === "success") {
        clearAllCookies();
        console.log('logout')
      }else{
      }
  })
  .catch(error => {
      console.error('Error:', error);
      alert("There was an error ");
  })

}

function clearAllCookies() {
    document.cookie.split(";").forEach((cookie) => {
        const eqPos = cookie.indexOf("=");
        const name = eqPos > -1 ? cookie.substr(0, eqPos) : cookie;
        document.cookie = name + "=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/";
    });
}