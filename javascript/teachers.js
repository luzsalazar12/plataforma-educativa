const documentosContainer = document.getElementById("documentos-container");

// para almacenar los datos de los profesores
let teachersData; // Variable global para almacenar los datos de los profesores

// Para cargar los datos desde el archivo JSON

const fetchDocumentosData = async () => {
    try {
        const respuesta = await fetch("./archivos_json/teachers-Data.json"); //El await se utiliza para esperar a que la solicitud se complete
        teachersData = await respuesta.json();//analiza y convertir el cuerpo de la respuesta en un objeto
        generarDocumentos(); // Llamar a la función para generar las tarjetas de profesores
    } catch (error) {
        console.error("Error al cargar los datos:", error);
    }
};

// Función para generar las tarjetas de profesores (documentos)
const generarDocumentos = () => {
     // Iterar a través de los datos de los profesores
    teachersData.forEach((documento, index) => {
        // Crear un elemento div para cada documento
        const documentoDiv = document.createElement("div");
        documentoDiv.className = "container";
        documentoDiv.dataset.tipo = documento.tipo;

        // lista de contacto: en base a los datos del profesor
        const listaContacto = `
            <ul>
                <li>Nombre: ${documento.contacto.nombre}</li>
                <li>Asignatura: ${documento.contacto.asignatura}</li>
                <li>Email: ${documento.contacto.email}</li>
                <li>Teléfono: ${documento.contacto.telefono}</li>
                <li>Dirección: ${documento.contacto.direccion}</li>
            </ul>
        `;
        //contenido HTML de la tarjeta de profesor
        documentoDiv.innerHTML = `
            <div class="teachers">
                <div class="foto">
                    <img src="${documento.foto}" alt="">
                </div>
                <div class="contenido">
                    <h2 class="teachers-title">${documento.nombre} (${documento.asignatura})</h2>
                    <ul class="socials">
                        <li>
                            <a href="${documento.linkedin}" target="_blank" title="linkedin">
                                <img src="./img/linkedin.svg" alt="" />
                            </a>
                        </li>
                        <li>
                            <a href="${documento.twitter}" target="_blank" title="twitter">
                                <img src="./img/twiter.svg" alt="" />
                            </a>
                        </li>
                        <li>
                            <a href="${documento.instagram}" target="_blank" title="instagram">
                                <img src="./img/insta.svg" alt="" />
                            </a>
                        </li>
                    </ul>
                    <div class="tab tab-descripcion" id="tab1_${index}">
                    <p>${documento.descripcion}</p>
                </div>
                <div class="tab tab-contacto hidden" id="tab2_${index}">
                    ${listaContacto}
                </div>
                    <div class="tab-buttons">
                        <button class="tab-button active-tab-button" onclick="toggleTab(${index}, 0)">Descripcion</button>
                        <button class="tab-button" onclick="toggleTab(${index}, 1)">Contacto</button>
                    </div>
                </div>
            </div>
        `;

        // Agrega la tarjeta de profesor al contenedor de documentos
        documentosContainer.appendChild(documentoDiv);

        // Ocultar automáticamente la pestaña de contacto al cargar la página
        const tabDescripcion = document.getElementById(`tab1_${index}`);
        const tabContacto = document.getElementById(`tab2_${index}`);
        tabDescripcion.style.display = "block"; // Mostrar la descripción
        tabContacto.style.display = "none"; // Ocultar el contacto
    });
};
// Llama a la función para cargar los datos de profesores desde el JSON
fetchDocumentosData();

// Función para alternar entre las pestañas de descripción y contacto
function toggleTab(profesorIndex, tabIndex) {
    let tabIdDescripcion = `tab1_${profesorIndex}`;
    let tabIdContacto = `tab2_${profesorIndex}`;
    let tabDescripcion = document.getElementById(tabIdDescripcion);
    let tabContacto = document.getElementById(tabIdContacto);

    if (tabIndex === 0) {
        tabDescripcion.style.display = "block";
        tabContacto.style.display = "none";
    } else {
        tabDescripcion.style.display = "none";
        tabContacto.style.display = "block";
    }

    // Cambia la clase de los botones para marcar el botón activo
    let buttons = document.getElementsByClassName("tab-button");
    for (let i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove("active-tab-button");
    }

    buttons[tabIndex].classList.add("active-tab-button");
}



/*{ <div class="calificador">
    <input type="radio" class="star" name="calificacion" value="1">
    <label for="estrella1">&#9733;</label>

    <input type="radio" class="star" name="calificacion" value="2">
    <label for="estrella2">&#9733;</label>

    <input type="radio" class="star" name="calificacion" value="3">
    <label for="estrella3">&#9733;</label>

    <input type="radio" class="star" name="calificacion" value="4">
    <label for="estrella4">&#9733;</label>

    <input type="radio" class="star" name="calificacion" value="5">
    <label for="estrella5">&#9733;</label>
</div> }*/
