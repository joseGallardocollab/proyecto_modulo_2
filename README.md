En este documento se detalla la funcionalidad del proyecto y procesos que lleva a cabo en cada pantalla.
--------------------------------------------------------------------------------------------------------

El proyecto está integrado en la carpeta "assets" conteniendo 7 archivos HTML donde se aloja la experiencia del proyecto en la carpeta "assets", también se contiene un modulado en subcarpetas "css" y "js".

Empezando por la carpeta "css" se integra el archivo "style.css" el cual contiene todos los aspectos visuales y animaciones para la experiencia final del proyecto.

Continuando con la carpeta "js" que integra el archivo "script.js" en el cual se alojan todas las funcionalidades que facilitan la experiencia relacionadas a eventos y a modificación de datos en LocalStore
logrando que estos datos sean dinamicos segun "usuarioLogeado".

--------------------------------------------------------------------------------------------------------

Y para finalizar una breve explicación de cada HTML en orden:

Los HTML cuentan con un header donde se alojan dos framework (boostrap y ionicFramework para iconos) además de la referencia a "style.css", un body donde se refleja el contenido junto a el titulo de la plataforma,
un footer donde se reservan los derechos y por último en algunas pantallas html se aloja un script DOM para inicializar los eventos al ingresar y cargar la pantalla.

1.- index.html: Es la primera experiencia de cara al usuario, donde el cliente debe elegir entre iniciar sesión o registrarse como usuario nuevo.
2.- register.html: Es la instancia donde el usuario nuevo puede agregar su nombre, nick y contraseña en un formulario para poder acceder a la plataforma de Alke Wallet.
3.- login.html: En la instancia del login el usuario puede ingresar sus credenciales si es que las tiene para acceder a la plataforma o en su defecto ser redireccionado a la pantalla
    "register.html" si es que no ha creado aun sus credenciales.
4.- menu.html: En esta instancia el cliente tiene 4 tarjetas de visualización, además de un botón "volver y cerrar sesión" que redirecciona a "index.html" volviendo al inicio y un botón "cerrar sesión" que 
    su funcionalidad es identica a "cerrar sesión" en ambas terminando la sesión del usuario e impidiendo el ingreso desde un link de manera directa.
    Tarjeta N° 1: Incluye el saldo disponible dinamico por cada usuario.
    Tarjeta N° 2: Incluye un botón para redirigir a la visualización de todos los movimientos del usuario.
    Tarjeta N° 3: La tarjeta incluye un botón para redireccionar a depósitos.
    Tarjeta N° 4: La tarjeta incluye un botón para redireccionar a retiros.
5.- deposit.html: Es la instancia donde el usuario puede añadir un depósito a su saldo, el saldo es actualizado de manera dinámica y mostrando un mensaje de éxito en caso de ser que el depósito sea correcto o
    mostrando un mensaje en caso de que el usuario fuerce un deposito negativo.
6.- sendmoney.html: Es la instancia donde el usuario puede retirar saldo, el saldo es actualizado de manera dinámica y mostrando un mensaje de éxito en caso de ser que el retiro sea correcto o
    mostrando un mensaje en caso de que el usuario fuerce un retiro mayor al saldo.
7.- transaction.html: En esta última instancia se mostrara una tabla con los últimos movimientos del cliente indicando si fueron "retiros o depósitos" junto a la fecha, en caso de no contener datos se mostrara la 
    tabla vacia.
--------------------------------------------------------------------------------------------------------

El proyecto cuenta con la rama main y la rama1.

