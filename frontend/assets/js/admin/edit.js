import { endpoint, getCookieValue, successfulSubmit, failedSubmit, preloader, logout } from '../dependency/utils.js'

const params = new URLSearchParams(location.search);
const id=params.get('id');
const form = document.getElementById('sampleForm');
form.addEventListener('submit', function(event){
    let formDataEntry=new FormData(form)
    preloader.style.display='flex';
    const csrfToken = getCookieValue('XSRF-TOKEN');
    event.preventDefault()
    let data={}
    for (const [key, value] of formDataEntry.entries()) {
        data[key]=value
    }
    data['id']= id
    fetch(new URL(endpoint+`admin/tasks/${id}`),{
        method:'PUT',
        credentials: "include",
        body:JSON.stringify(data),
        headers: {
            'X-Requested-With': 'XMLHttpRequest',
            'X-XSRF-TOKEN': csrfToken,
            "Content-Type": "application/json",
        },
    }).then((response)=>{
        if (!response.ok) {
            failedSubmit(response.json)
            throw new Error('Network response was not ok')
        }
        return response.json()
    }).then((data)=>{
        console.log(data.result)
        if (data.result=='success') {
            successfulSubmit('Task Updated Successfully...')
            setTimeout(() => {
                window.location="./dashboard.html"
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
        fetch(new URL(endpoint+`admin/tasks/${id}`),{
            method: "GET",
            credentials: 'include',
            headers: {
                'X-Requested-With': 'XMLHttpRequest',
            },
        }).then((response)=>{
            if (!response.ok) {
                window.location=window.location.origin+'/pages/guest/login.html';
                throw new Error('Network response was not ok ');
            }
            return response.json();
        }).then(data => {
            let resp=data.data
            document.getElementById('title').value=resp.title
            document.getElementById('description').value=resp.description
            preloader.style.display='none';
        }).catch(error => {
            console.error('Error:', error);
            preloader.style.display = "none";
            window.location=window.location.origin+'/pages/guest/login.html';
        });
    }

    edit()
})

document.getElementById('logout').addEventListener('click',function(){
    logout('admin/logout')
    setTimeout(() => {
        window.location=window.location.origin+'/pages/guest/login.html';
    }, 1000);
})