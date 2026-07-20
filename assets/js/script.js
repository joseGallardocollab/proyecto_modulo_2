function mostrarLoading() {
    const loadingScreen = document.getElementById("loading-screen");
    if (loadingScreen) {
        loadingScreen.classList.remove("d-none");}
    }

//Redirección Index
function redireccionAIndex() {
    mostrarLoading();
    setTimeout(() => {
        window.location.href = "index.html";
    }, 500);
}

//Redirección login
function redireccionALogin() {
    mostrarLoading();
    setTimeout(() => {
        window.location.href = "login.html";
    }, 500);
}

//Redirecciones
function redireccionAMenu() {
    mostrarLoading();
    setTimeout(() => {
        window.location.href = "menu.html";
    }, 800);
}

function redirecionATransaccion() {
    mostrarLoading();
    setTimeout(() => {
        window.location.href = "transaction.html";
    }, 800);
}

function redirecionADeposit() {
    mostrarLoading();
    setTimeout(() => {    
        window.location.href = "deposit.html";
    }, 800);
}

function redirecionASendmoney() {
    mostrarLoading();
    setTimeout(() => {
        window.location.href = "sendmoney.html";
    }, 800);
}

//función para el formulario de registro
const formRegistro = document.getElementById("formulario-registro");
if (formRegistro) {
    document.getElementById("formulario-registro").addEventListener("submit", function(event) {
    event.preventDefault();

        // Obtiene valores de los campos
        const nombre = document.getElementById("nombre").value.trim();
        const usuario = document.getElementById("usuario").value.trim();
        const password = document.getElementById("contrasena").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        // Elementos de interfaz
        const errorText = document.getElementById("is-text-error");
        const cardRegistro = document.getElementById("card-registro");
        const cardPass = document.getElementById("card-pass");

        // valida la contraseña y limpia los campos
        if (password !== confirmPassword) {
            errorText.classList.remove("d-none");
            document.getElementById("contrasena").value = "";
            document.getElementById("confirmPassword").value = "";
        return; 
        } else {
            errorText.classList.add("d-none");
        }

        const nuevoUsuario = { nombre, usuario, password };

        const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

        // El usuario no se puede repetir
        const existeUsuario = usuarios.some(u => u.usuario === usuario);
        if (existeUsuario) {
            errorText.innerHTML = `
                <div class="d-flex align-items-center justify-content-center text-warning">
                <i class="ion-alert-circled me-2 text-yellow"></i>
                ¡¡¡El usuario ya existe, elige otro!!!
                </div>
            `;
            errorText.classList.remove("d-none");
        return;
        }

        usuarios.push(nuevoUsuario);

        localStorage.setItem("usuarios", JSON.stringify(usuarios));

        cardRegistro.classList.add("d-none");
        cardPass.classList.remove("d-none");
    });
}

//Función para logear
const formLogin = document.getElementById("formulario-login");
if (formLogin) {
    //Evento formulario login
    document.getElementById("formulario-login").addEventListener("submit", function(event) {
    event.preventDefault();

        // Obtiene valores de los campos
        const usuario = document.getElementById("usuario").value.trim();
        const password = document.getElementById("contrasena").value;

        // Elemento de interfaz
        const errorText = document.getElementById("is-error");
        
        const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
        //busca el usuario
        const usuarioEncontrado = usuarios.find(function(user){
            return user.usuario === usuario && user.password === password;
        })


        if (usuarioEncontrado) {
            mostrarLoading();
            errorText.classList.add("d-none");
            localStorage.setItem("usuarioLogeado", JSON.stringify(usuarioEncontrado));          
            redireccionAMenu();
        } else {           
            errorText.classList.remove("d-none");
            document.getElementById("contrasena").value = "";
        }   
       
    });
}    

//Función saldo cliente en card de selección en menú
const cardSelector = document.getElementById("cardSelector");
if (cardSelector) {
    function saldoCliente() {
        const saldo = Number(localStorage.getItem("saldo")) || 0;
        document.querySelector(".saldo").textContent = 
            "$" + saldo.toLocaleString("es-CL");
    }

    saldoCliente();
}

//revisión de usuario logeado
function UserValidation() {
    const usuarioLogeado = localStorage.getItem("usuarioLogeado");
        if (!usuarioLogeado) {
            window.location.href = "login.html";
        }
    }

//cerrar sesión
function logOut(){
    localStorage.removeItem("usuarioLogeado");
    mostrarLoading();
    setTimeout(() => {
        window.location.href = "index.html";
    }, 500);
}
