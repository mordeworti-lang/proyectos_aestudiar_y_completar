const form = document.getElementById('loginForm')

form.addEventListener(`submit`,(e) => {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    if (username === "admin"&&password === "123456"){
    
            document.getElementById('mensaje').innerHTML = "<h1>Bienvenido</h1>";
      
    }else{
        document.getElementById('mensaje').innerHTML = "<h1>Usuario o contraseña incorrectos</h1>";
    }
})