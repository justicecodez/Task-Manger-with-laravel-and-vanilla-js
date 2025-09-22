import { endpoint, getCookieValue, successfulSubmit, failedSubmit, preloader, logout } from '../dependency/utils.js'
import { userTaskListTable } from '../dependency/template.js';

const root=document.getElementById('app')
const params = new URLSearchParams(location.search);
const id=params.get('id');
const form = document.getElementById('sampleForm');

form.addEventListener('submit', function(event){
    let formDataEntry=new FormData(form)
    formDataEntry.append('task_id', id);
    preloader.style.display='flex';
    const csrfToken = getCookieValue('XSRF-TOKEN');
    event.preventDefault()
    fetch(new URL(endpoint+`user/tasklist`),{
        method:'POST',
        credentials: "include",
        body:formDataEntry,
        headers: {
            'X-Requested-With': 'XMLHttpRequest',
            'X-XSRF-TOKEN': csrfToken,
        },
    }).then((response)=>{
        if (!response.ok) {
            response.json().then(data => {
                failedSubmit(data);
            });
            throw new Error('Network response was not ok')
        }
        return response.json()
    }).then((data)=>{
        if (data.result=='success') {
            successfulSubmit(data.message)
            setTimeout(() => {
                window.location.reload();
            }, 1500);
        }else{
            failedSubmit(data)
        }
    }).catch(error => {
      console.error('Error:', error);
      alert("There was an error submitting the form.");
    });
})

window.addEventListener('DOMContentLoaded',()=>{
    preloader.style.display='flex';
    const edit=()=>{
        fetch(new URL(endpoint+`user/task/${id}`),{
            method: "GET",
            credentials: 'include',
            headers: {
                'X-Requested-With': 'XMLHttpRequest',
            },
        }).then((response)=>{
            if (!response.ok) {
                // window.location=window.location.origin+'/pages/guest/login.html';
                throw new Error('Network response was not ok ');
            }
            return response.json();
        }).then(data => {
            preloader.style.display='none';
            let taskList=data.data;
            if (taskList.length>0) {
                let title=taskList[0]['task_title']
                document.getElementById('taskTitle').textContent=title
                document.getElementById('underTasklist').textContent=`This table represent task list under Task: ${title}`
                taskList.forEach(row => {
                    root.appendChild(userTaskListTable(row.title, row.description, row.status, row.due_date, row.priority, row.id))
                });
            }else{
                let row=document.createElement('tr');
                let cell=document.createElement('td');
                cell.setAttribute('colspan','7');
                cell.classList.add('text-center','p-4','text-gray-500', 'font-bold');
                cell.textContent="No Task List Found Under this Task";
                row.appendChild(cell);
                root.appendChild(cell);
            }
        }).catch(error => {
            console.error('Error:', error);
            preloader.style.display = "none";
            // window.location=window.location.origin+'/pages/guest/login.html';
        });
    }

    edit()
})

document.getElementById("logout").addEventListener("click", function () {
  logout('user/logout');
  setTimeout(() => {
    window.location = window.location.origin + "/pages/guest/login.html";
  }, 1000);
});