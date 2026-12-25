// Contenedor de estrellas
const contenedor = document.getElementById("estrellas");

// Cantidad de estrellas
const cantidadEstrellas = 180;

// Generar estrellas
for (let i = 0; i < cantidadEstrellas; i++) {

    // Crear elemento
    const estrella = document.createElement("div");

    estrella.classList.add("estrella");

    // Posición aleatoria
    const x = Math.random() * 100;
    const y = Math.random() * 100;

    // Tamaño aleatorio
    const tamaño = Math.random() * 2 + 1;

    // Aplicar propiedades
    estrella.style.left = x + "%";
    estrella.style.top = y + "%";

    estrella.style.width = tamaño + "px";
    estrella.style.height = tamaño + "px";

    // Animaciones diferentes
    estrella.style.animationDelay = Math.random() * 5 + "s";

    estrella.style.animationDuration =
        (Math.random() * 3 + 2) + "s";

    // Agregar al cielo
    contenedor.appendChild(estrella);
}

// Botón para comenzar
const boton = document.getElementById("btnComenzar");

const galeria = document.getElementById("galeria");

boton.addEventListener("click", function() {

    galeria.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});

// ==================================
// VISOR DE FOTOGRAFÍAS
// ==================================

// Obtener elementos
const visor = document.getElementById("visor-foto");

const imagenAmpliada = document.getElementById("imagen-ampliada");

const descripcionAmpliada =
    document.getElementById("descripcion-ampliada");

const cerrarVisor = document.getElementById("cerrar-visor");

// Obtener botones de fotografías
const botonesFotos = document.querySelectorAll(".abrir-foto");

// Recorrer todas las fotografías
botonesFotos.forEach(function(botonFoto) {

    botonFoto.addEventListener("click", function() {

        // Obtener fotografía seleccionada
        const imagen = botonFoto.querySelector("img");

        // Obtener descripción
        const tarjeta = botonFoto.closest(".tarjeta-recuerdo");

        const descripcion = tarjeta.querySelector("h3").textContent;

        // Mostrar fotografía ampliada
        imagenAmpliada.src = imagen.src;
        imagenAmpliada.alt = imagen.alt;

        // Mostrar descripción
        descripcionAmpliada.textContent = descripcion;

        // Abrir visor
        visor.showModal();

    });

});

// Cerrar visor
cerrarVisor.addEventListener("click", function() {

    visor.close();

});

// ==================================
// MENSAJES DE LOS AMIGOS
// ==================================

// Datos de los siete amigos
const amigos = [
    {
        nombre: "Paquito",
        foto: "recuerdos/Paco.png",
        mensaje: "Hapi verde cabezaehuevo, que te la pases bien en tu cumpleaños y que el jojojo te felicite"
    },
    {
        nombre: "El macaco sad boy Juan",
        foto: "recuerdos/Juan.png",
        mensaje: "Brochacha se te quiere igual que el tétanos y un pedo a media diarrea, tqm linda gatita"
    },
    {
        nombre: "Fernando",
        foto: "recuerdos/Fer.png",
        mensaje: "Muchas felicidades loka. Sigue cumpliendo muchos más años y que no te truenen las rodillas, saludos ✌🏻🔥"
    },
    {
        nombre: "Sherlyn",
        foto: "recuerdos/Sher.png",
        mensaje: "Feliz cumpleaños, Andrea! Espero que la pases muy bien hoy, que haya pastel y que la gente que quieres esté contigo. Y ya que andamos en Navidad, feliz Navidad también! Que este año nuevo te vaya muy bonito y que se te cumplan las cosas que quieres. Espero y disfrutes tu cumpleaños."
    },
    {
        nombre: "Chris",
        foto: "recuerdos/Chris.jpeg",
        mensaje: "Quiero decirte que eres una persona muy importante para mi y te aprecio mucho, perdon si a veces soy muy molesto pero es porque te quiero jajajajaja, me gusta mucho pasar tiempo contigo aunque estemos haciendo nada, simplemente disfruto de tu compañia, espero que te la pases muy bien en tu día y te deseo lo mejor para este año nuevo que viene, creo en tí y se que podrás superar cualquier situación que ocurra este año y siempre podrás contar conmigo cuando me necesites. Feliz cumpleaños Andrea!"
    },
    {
        nombre: "Eduardo",
        foto: "imagenes/amigos/amigo6.jpg",
        mensaje: "🫂"
    },
    {
        nombre: "Esmyy",
        foto: "recuerdos/Esmyy.jpeg",
        mensaje: "Holii andreita, ¡feliz cumpleaños! Espero que te lo pases de maravilla, gracias por ser mi amiga y por escucharme y putearme cuando lo requiero kejejdjejjed Perdona si luego no te contesto los reels de insta, soi una mala amiga 0/10, y aunque no te lo diga mucho, te quiero muchoo, hacer una amistad contigo sin duda alguna ha sido de las cosas más lindas este año, gracias por toda tu confianza al contarme cosas, gracias por el regalo de ser mi amiga. 💛💛💛"
    }
];

// Obtener elementos
const estrellasAmigos = document.querySelectorAll(".estrella-amigo");

const visorMensaje = document.getElementById("visor-mensaje");

const fotoAmigo = document.getElementById("foto-amigo");

const nombreAmigo = document.getElementById("nombre-amigo");

const textoAmigo = document.getElementById("texto-amigo");

const cerrarMensaje = document.getElementById("cerrar-mensaje");

// Función para mostrar el mensaje
function mostrarMensaje(indice) {

    const amigo = amigos[indice];

    if (!amigo) return;

    fotoAmigo.src = amigo.foto;
    fotoAmigo.alt = "Fotografía de " + amigo.nombre;

    nombreAmigo.textContent = amigo.nombre;
    textoAmigo.textContent = amigo.mensaje;

    visorMensaje.showModal();
}

// Eventos de las estrellas
estrellasAmigos.forEach(function(estrella) {

    estrella.addEventListener("click", function() {

        const indice = Number(estrella.dataset.amigo);

        mostrarMensaje(indice);

    });

    // Permitir usar Enter o Espacio
    estrella.addEventListener("keydown", function(evento) {

        if (evento.key === "Enter" || evento.key === " ") {

            evento.preventDefault();

            const indice = Number(estrella.dataset.amigo);

            mostrarMensaje(indice);
        }

    });

});

// Cerrar mensaje
cerrarMensaje.addEventListener("click", function() {

    visorMensaje.close();

});

const btnConstelacion = document.getElementById("btnConstelacion");

btnConstelacion.addEventListener("click", function() {

    document.getElementById("constelacion").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});