import { endpoint, preloader, successfulSubmit, getCookieValue, failedSubmit } from "../dependency/utils.js";
const login=document.getElementById('loginForm');

login.addEventListener('submit',async(e)=>{
    e.preventDefault();
    preloader.style.display="flex";
    const formData=new FormData(login);
    try{
        const csrfRequest = async () => {
            await fetch(new URL("http://127.0.0.1:8000/sanctum/csrf-cookie"), {
                method: "GET",
                credentials: "include",
            });
        };
        const loginRequest= async ()=>{
            const xsrf = getCookieValue('XSRF-TOKEN')
            await fetch(new URL(endpoint+"login"),{
                method: "POST",
                body: formData,
                credentials: 'include',
                headers: {
                    'X-Requested-With': 'XMLHttpRequest',
                    'X-XSRF-TOKEN': xsrf, 
                },
            }).then(response => {
                if (!response.ok) {
                    response.json().then(data => {
                        failedSubmit(data);
                    });
                    throw new Error('Network response was not ok ');
                }
                return response.json();
            })
            .then(data => {
                preloader.style.display = "none";
                if(data.result === 'success'){
                    successfulSubmit("Login successful! Redirecting...");
                    setTimeout(() => {
                        window.location = data.route;
                    }, 2000);
                }else{
                    failedSubmit(data);
                }
            })
        }
        await csrfRequest();
        await loginRequest();

    }catch(error){
        console.error('Error:',error);
        preloader.style.display="none";
    }
});