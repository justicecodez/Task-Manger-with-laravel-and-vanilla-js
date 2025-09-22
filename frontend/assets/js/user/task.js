import { endpoint, preloader, logout } from "../dependency/utils.js";
import { userTaskListTable } from "../dependency/template.js";

const root=document.getElementById('app')

window.addEventListener('DOMContentLoaded',()=>{
    preloader.style.display='flex';
    const task= async ()=>{
        await fetch(new URL(endpoint+"user/tasklist"),{
            credentials: "include",
            method: "GET",
            headers: {
                "Accept": "application/json",
                'X-Requested-With': 'XMLHttpRequest',
            },
        }).then(response => {
            if (!response.ok) {
                // window.location=window.location.origin+'/pages/guest/login.html';
                throw new Error('Network response was not ok ');
            }
            return response.json();
        }).then((data)=>{
            const task=data.data
            preloader.style.display='none';
            if (task.length>0) {
                task.forEach(row => {
                    root.appendChild(userTaskListTable(row.title, row.description, row.status, row.due_date, row.priority, row.id))
                });
            }else{
                let row=document.createElement('tr');
                let cell=document.createElement('td');
                cell.setAttribute('colspan','7');
                cell.classList.add('text-center','p-4','text-gray-500', 'font-semibold');
                cell.textContent="No task list found";
                row.appendChild(cell);
                root.appendChild(cell);
            }
        }).catch(error => {
            console.error('Error:', error);
            preloader.style.display = "none";
            window.location=window.location.origin+'/pages/guest/login.html';
        });
    }

    task()
})

document.getElementById("logout").addEventListener("click", function () {
  logout('user/logout');
  setTimeout(() => {
    window.location = window.location.origin + "/pages/guest/login.html";
  }, 1000);
});