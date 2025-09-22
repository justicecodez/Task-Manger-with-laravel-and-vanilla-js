import { endpoint,  preloader, successfulSubmit, failedSubmit, getCookieValue, logout } from "../dependency/utils.js";
import { table } from "../dependency/template.js";

const root=document.getElementById('app');
const form = document.getElementById("sampleForm");

window.addEventListener('DOMContentLoaded',()=>{
    preloader.style.display='flex';
    const task=()=>{
        fetch(new URL(endpoint+"admin/tasks"),{
            method: "GET",
            credentials: 'include',
            headers: {
                'X-Requested-With': 'XMLHttpRequest',
            },
        }).then(response => {
            if (!response.ok) {
                window.location=window.location.origin+'/pages/guest/login.html';
                throw new Error('Network response was not ok ');
            }
            return response.json();
        })
        .then(data => {
            const task=data.data
            preloader.style.display='none';
            if (task.length>0) {
                task.forEach(row => {
                    root.appendChild(table(row.id, row.title, row.description, row.created_at))
                });
            }else{
                let row=document.createElement('tr');
                let cell=document.createElement('td');
                cell.setAttribute('colspan','3');
                cell.classList.add('text-center','p-4','text-gray-500');
                cell.textContent="No data found";
                row.appendChild(cell);
                root.appendChild(cell);
            }
        })
        .catch(error => {
            console.error('Error:', error);
            preloader.style.display = "none";
            window.location=window.location.origin+'/pages/guest/login.html';
        });
    }
    task();
});

// Handle form submission
form.addEventListener("submit", (e) => {
  e.preventDefault();
  let data= new FormData(form);
  preloader.style.display='flex';
  const csrfToken = getCookieValue('XSRF-TOKEN');
  fetch(new URL(endpoint+"admin/tasks"),{
    method: "POST",
    credentials: 'include',
    headers: {
        'X-Requested-With': 'XMLHttpRequest',
        'X-XSRF-TOKEN': csrfToken
    },
    body: data
  }).then(response => {
      if (!response.ok) {
          throw new Error('Network response was not ok ');
      }
      return response.json();
  })
  .then(data => {
      if (data.result === "success") {
        modal.classList.remove("active");
        successfulSubmit("Task created successfully!");
        setTimeout(() => {
            window.location.reload();
        }, 1500);
      }else{
        failedSubmit(data);
      }
  })
  .catch(error => {
      console.error('Error:', error);
      alert("There was an error submitting the form.");
  });
  form.reset();
});

document.getElementById('logout').addEventListener('click',function(){
    logout('admin/logout')
    setTimeout(() => {
        window.location=window.location.origin+'/pages/guest/login.html';
    }, 1000);
    // 
})