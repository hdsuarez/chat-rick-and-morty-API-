// =========================================
// OBTENCIÓN DE ELEMENTOS DEL DOM
// =========================================

// Contenedor donde se mostrarán los mensajes
const chatMessages = document.getElementById("chatMessages");

// Input donde el usuario escribe
const userInput = document.getElementById("userInput");

// Botón para enviar el mensaje
const sendBtn = document.getElementById("sendBtn");

// =========================================
// FUNCIÓN PARA AGREGAR MENSAJES AL CHAT
// =========================================
function addMessage(text, sender, image = null) {

    // Creamos un div para el mensaje
    const messageDiv = document.createElement("div");

    // Agregamos clases CSS (message + user o bot)
    messageDiv.classList.add("message", sender);

    // Insertamos el texto HTML del mensaje
    messageDiv.innerHTML = text;

    // Si el mensaje tiene imagen (solo el bot)
    if (image) {

        // Creamos la etiqueta img
        const img = document.createElement("img");

        // Asignamos la URL de la imagen
        img.src = image;

        // Agregamos la imagen al mensaje
        messageDiv.appendChild(img);
    }

    // Insertamos el mensaje en el chat
    chatMessages.appendChild(messageDiv);

    // Scroll automático hacia el último mensaje
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// =========================================
// FUNCIÓN QUE CONSULTA LA API
// =========================================
function searchCharacter(name) {

    // Construimos la URL con el nombre del personaje
    const url = `https://rickandmortyapi.com/api/character?name=${encodeURIComponent(name)}`;

    // Hacemos la solicitud HTTP con fetch
    fetch(url)

        // Convertimos la respuesta en JSON
        .then(response => {

            // Si la respuesta falla, lanzamos un error
            if (!response.ok) {
                throw new Error("Personaje no encontrado");
            }

            // Convertimos la respuesta a objeto JS
            return response.json();
        })

        // Procesamos los datos recibidos
        .then(data => {

            // Tomamos el primer personaje encontrado
            const character = data.results[0];

            // Creamos el mensaje formateado
            const botMessage = `
                <strong>Encontré a ${character.name}</strong><br>
                Especie: ${character.species}<br>
                Estado: ${character.status}<br>
                Ubicación: ${character.location.name}
            `;

            // Mostramos el mensaje del bot
            addMessage(botMessage, "bot", character.image);
        })

        // Capturamos errores
        .catch(error => {

            // Mostramos mensaje de error en el chat
            addMessage(
                "❌ No encontré ese personaje. Intenta con otro nombre.",
                "bot"
            );
        });
}

// =========================================
// EVENTO CLICK DEL BOTÓN
// =========================================
sendBtn.addEventListener("click", () => {

    // Obtenemos el texto del input
    const text = userInput.value.trim();

    // Si el input está vacío, salimos
    if (text === "") return;

    // Mostramos el mensaje del usuario
    addMessage(text, "user");

    // Consultamos la API
    searchCharacter(text);

    // Limpiamos el input
    userInput.value = "";
});

// =========================================
// EVENTO AL PRESIONAR ENTER
// =========================================
userInput.addEventListener("keypress", (e) => {

    // Si la tecla presionada es Enter
    if (e.key === "Enter") {

        // Simulamos el click del botón
        sendBtn.click();
    }
});
