
document.addEventListener("DOMContentLoaded", function () {

    // Mensaje original de bienvenida (alert)
    if (document.title.includes("Pagina principal")) {
        alert("Bienvenido a mi blog en proceso :D!");
    }

    // Mensaje flotante animado
    if (document.title.includes("Pagina principal")) {

        const mensaje = document.createElement("div");
        mensaje.textContent = "🎵 ¡Bienvenido al Blog Musical! 🎧";
        mensaje.style.position = "fixed";
        mensaje.style.top = "10px";
        mensaje.style.left = "50%";
        mensaje.style.transform = "translateX(-50%)";
        mensaje.style.background = "#e63946";
        mensaje.style.color = "white";
        mensaje.style.padding = "10px 20px";
        mensaje.style.borderRadius = "6px";
        mensaje.style.boxShadow = "0 4px 8px rgba(0,0,0,0.4)";
        mensaje.style.fontSize = "18px";
        mensaje.style.zIndex = "1000";
        mensaje.style.opacity = "0";
        mensaje.style.transition = "opacity 1s";
        document.body.appendChild(mensaje);

        setTimeout(() => mensaje.style.opacity = "1", 200);
        setTimeout(() => {
            mensaje.style.opacity = "0";
            setTimeout(() => mensaje.remove(), 1000);
        }, 3000);

        // Fondo dinámico según el mouse
        document.body.addEventListener("mousemove", function (event) {
            let x = event.clientX / window.innerWidth;
            document.body.style.backgroundColor = `rgb(${20 + x * 30}, 0, 0)`;
        });
    }

    // Animación de imágenes
    const imagenes = document.querySelectorAll("img");
    imagenes.forEach(img => {
        img.style.transition = "transform 0.3s";
        img.addEventListener("mouseover", () => img.style.transform = "scale(1.05)");
        img.addEventListener("mouseout", () => img.style.transform = "scale(1)");
    });

    // Validaciones del formulario
    if (document.title.includes("Formulario de registro")) {

        // Mensaje original en formulario
        alert("Por favor, llene sus datos correctamente o no serás admitido :)");

        const form = document.querySelector("form");

        form.addEventListener("submit", function (event) {
            event.preventDefault();

            const nombre = document.getElementById("nombre");
            const apellido = document.getElementById("apellido");
            const edad = document.getElementById("edad");

            let valido = true;

            // Reset visual
            [nombre, apellido, edad].forEach(campo => {
                campo.style.border = "2px solid transparent";
            });

            // Validación de nombre
            if (nombre.value.trim() === "") {
                nombre.style.border = "2px solid red";
                valido = false;
            } else {
                nombre.style.border = "2px solid green";
            }

            // Validación de apellido
            if (apellido.value.trim() === "") {
                apellido.style.border = "2px solid red";
                valido = false;
            } else {
                apellido.style.border = "2px solid green";
            }

            // Validación de edad
            if (edad.value <= 0 || edad.value === "") {
                edad.style.border = "2px solid red";
                valido = false;
            } else {
                edad.style.border = "2px solid green";
            }

            // Error (mensaje corto)
            if (!valido) {
                alert("Por favor, corrige los campos marcados.");
                return;
            }

            // Registro correcto
            alert("¡Gracias por registrarte! Habrá publicaciones pronto :)");
            form.reset();

            setTimeout(() => {
                [nombre, apellido, edad].forEach(campo => {
                    campo.style.border = "2px solid transparent";
                });
            }, 2000);
        });
    }
});
