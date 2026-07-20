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

        const nuevoUsuario = { nombre, usuario, password, saldo: 0 };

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

//tomar el usuario logeado
function getUsuarioLogeado() {
  return JSON.parse(localStorage.getItem("usuarioLogeado"));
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
    const usuarioLogeado = getUsuarioLogeado();
    if (usuarioLogeado) {
        function saldoCliente() {
            const saldo = usuarioLogeado.saldo || 0;
            const saldoElement = document.getElementById("saldo");
            if (saldoElement) {
            saldoElement.textContent = "$" + saldo.toLocaleString("es-CL");
            }
        }
        saldoCliente();
    }   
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

//Función para activar card
function activarCard(saldo){
    const activa = document.getElementById("cardActiva");
    const inactiva = document.getElementById("cardInactiva");
    const spanSaldoActivo = document.getElementById("saldoActivo");

    activa.classList.add("d-none");
    inactiva.classList.remove("d-none");

     if (spanSaldoActivo) {
        spanSaldoActivo.textContent = "$" + saldo.toLocaleString("es-CL");
    }
}

function obtenerSaldo() {
  let usuarioLogeado = getUsuarioLogeado();
  return usuarioLogeado ? usuarioLogeado.saldo : 0;
}

function actualizarSaldo(nuevoSaldo) {
    document.querySelectorAll(".saldo").forEach(el => {
        el.textContent = "$" + nuevoSaldo.toLocaleString("es-CL");
    });
}

function actualizarSaldoUsuario(nuevoSaldo) {
  let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  let usuarioLogeado = getUsuarioLogeado();

  usuarios = usuarios.map(u => {
    if (u.usuario === usuarioLogeado.usuario) {
      u.saldo = nuevoSaldo;
      usuarioLogeado.saldo = nuevoSaldo;
    }
    return u;
  });

  localStorage.setItem("usuarios", JSON.stringify(usuarios));
  localStorage.setItem("usuarioLogeado", JSON.stringify(usuarioLogeado));
}

//Guarda la transacción
function guardarTransaccion(saldo, metodo) {
  let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  let usuarioLogeado = getUsuarioLogeado();

  usuarios = usuarios.map(u => {
    if (u.usuario === usuarioLogeado.usuario) {
      if (!u.historial) u.historial = [];
      u.historial.push({
        saldo: saldo,
        metodo: metodo,
        fecha: new Date().toLocaleDateString("es-CL")
      });
      usuarioLogeado.historial = u.historial;
    }
    return u;
  });

  localStorage.setItem("usuarios", JSON.stringify(usuarios));
  localStorage.setItem("usuarioLogeado", JSON.stringify(usuarioLogeado));
}


//actualización de tabla
function cargarHistorial() {
    const usuarioLogeado = getUsuarioLogeado();
    const tabla = document.getElementById("tablaHistorial");

    if (!usuarioLogeado || !usuarioLogeado.historial) return;

    tabla.innerHTML = "";

    usuarioLogeado.historial.slice().reverse().forEach(transaccion => {
        const fila = document.createElement("tr");
        fila.innerHTML = `
        <td>$${transaccion.saldo.toLocaleString("es-CL")}</td>
        <td>${transaccion.metodo}</td>
        <td>${transaccion.fecha}</td>
        `;
        tabla.appendChild(fila);
    });
}


//logica de deposito
const formDeposito = document.getElementById("formulario-deposito");
if (formDeposito) {
    function realizarDeposito(event) {
        event.preventDefault();
        const monto = Number(document.getElementById("montoDeposito").value);
        const metodo = "Deposito";
        let usuarioLogeado = getUsuarioLogeado();
        let saldo = usuarioLogeado ? usuarioLogeado.saldo : 0;

        if (monto <= 1 || metodo === "") {
            alert("Por favor ingresa un monto válido.");
            return;
        }
     
        saldo += monto;

        actualizarSaldoUsuario(saldo);  
        actualizarSaldo(saldo);
        formDeposito.reset();
        activarCard(saldo);
        guardarTransaccion(saldo, metodo);
    }
}

//logica de retiro
const formRetiro = document.getElementById("formulario-retiro");
if (formRetiro) {

    function realizarRetiro(event) {
        event.preventDefault();
        const monto = Number(document.getElementById("montoRetiro").value);
        const metodo = "Retiro";
        let usuarioLogeado = getUsuarioLogeado();
        let saldo = usuarioLogeado ? usuarioLogeado.saldo : 0;

        if (monto <= 0 ||  metodo === "") {
            alert("Por favor ingresa un monto válido.");
            return;
        }

        if (monto > saldo) {
            alert("No puedes retirar más de tu saldo disponible.");
            return;
        }
        
        saldo -= monto;

        actualizarSaldoUsuario(saldo);  
        actualizarSaldo(saldo);
        formRetiro.reset();
        activarCard(saldo);
        guardarTransaccion(saldo, metodo);
    }
}

