// Obtén el elemento contenedor de documentos
const documentosContainer = document.getElementById("documentos-container");

// Obtén los elementos relevantes del menú desplegable
const filtroToggle = document.getElementById("filtro-toggle");
const filtroContent = document.getElementById("filtro-content");

// Agrega un evento de clic al botón de filtro para mostrar/ocultar el menú en pantallas pequeñas
filtroToggle.addEventListener("click", () => {
    if (filtroContent.style.display === "block") {
        filtroContent.style.display = "none";
    } else {
        filtroContent.style.display = "block";
    }
});

// Agrega eventos de clic a los botones de filtro para realizar la filtración
const filtroButtons = document.querySelectorAll(".filtro-buttons button");
filtroButtons.forEach(button => {
    button.addEventListener("click", () => {
        const tipoFiltro = button.getAttribute("data-tipo");

        // Lógica de filtrado: puedes implementarla aquí según tus necesidades
        // Por ejemplo, puedes ocultar/mostrar los documentos en función del tipo de filtro

        // Después de aplicar el filtro, asegúrate de ocultar el menú desplegable en pantallas pequeñas
        if (window.innerWidth <= 600) {
            filtroContent.style.display = "none";
        }
    });
});

// Resto del código para cargar y mostrar documentos como lo hacías anteriormente
const urlParams = new URLSearchParams(window.location.search);
const carreraName = urlParams.get('carrera');
const jsonFileName = urlParams.get('materia');
const jsonFilePath = `archivos_json/${carreraName}/${jsonFileName}`;

fetch(jsonFilePath)
    .then(response => response.json())
    .then(documentosData => {
        documentosData.forEach(documento => {
            const documentoDiv = document.createElement("div");
            documentoDiv.className = "rectangulo";
            documentoDiv.dataset.tipo = documento.tipo;

            documentoDiv.innerHTML = `
                <div class="documentos">
                    <div class="icono_documento">
                        <img src="imagenes/iconos/pdf.svg" alt="">
                    </div>
                    <div class="contenido_documento">
                        <h2 class="documento-title">${documento.titulo}</h2>
                        <p>${documento.profesor}</p>
                        <p>${documento.descripcion}</p>
                        <a href="${documento.enlace}" class="ver-archivo">Ver Archivo</a>
                    </div>
                </div>`;
            documentosContainer.appendChild(documentoDiv);
        });
    });
