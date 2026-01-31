const btnEl = document.querySelector(".btn");

const inputEl = document.getElementById("input");

const copyIconEl = document.querySelector(".fa-copy");

const alertContainerEl = document.querySelector(".alert-container");

copyIconEl.addEventListener("click", ()=>{
    copyPassword();
    if(inputEl.value){
        alertContainerEl.classList.remove("active");
        setTimeout(()=>{
            alertContainerEl.classList.add("active");
            }, 2000);
    }
});

btnEl.addEventListener("click", ()=>{
    createPassword();
});

function createPassword(){
    const chars = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*?";
    const passwordLength = 14;
    let password = "";
    for (let index = 0; index < passwordLength; index++) {
        const randomNumber = Math.floor(Math.random() * chars.length);
        password += chars.substring(randomNumber, randomNumber + 1);
    }
    inputEl.value = password;
    alertContainerEl.innerText = password + " copied!"
}

function copyPassword(){
    inputEl.select();
    inputEl.setSelectionRange(0, 9999);
    navigator.clipboard.writeText(inputEl.value);
}


