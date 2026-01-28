const  user = document.getElementById("user");
const  password = document.getElementById("password");
const  login = document.getElementById("login");

const USER = "admin";
const PASSWORD = "123456"; 

login.addEventListener("click", () => {
    if (user.value === USER && password.value === PASSWORD) {
        console.log("Login correcto");
    } else {
        console.log("Login incorrecto");
    }
});
