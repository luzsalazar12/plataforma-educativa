// Función para cargar las carreras desde el JSON
function loadCarrerasTemplate() {
    const sectionsPlaceholder = document.getElementById('sections-placeholder');
    const urlParams = new URLSearchParams(window.location.search);
    const carreraName = urlParams.get('carrera');
    const jsonFileName = urlParams.get('json');
    const jsonFilePath = `json_carreras/${carreraName}/${jsonFileName}`;
    
    fetch(jsonFilePath)
        .then(response => response.json())
        .then(data => {
            const carreras = data.carreras || [];
            
            if (carreras.length === 0) {
                sectionsPlaceholder.innerHTML = "<p>No hay documentos disponibles para esta carrera.</p>";
                return;
            }
            const sectionsHtml = carreras
                .map(carrera => {
                    const sections = carrera.sections || [];
                    const sectionsHtml = sections
                        .map(section => {
                            const links = section.links || [];
                            const linksHtml = links
                                .map(link => `<li><a href="${link.href}">${link.text}</a></li>`)
                                .join('');
                            return `
                            <section class="anio">
                                <h2>${section.title}</h2>
                                <ul>${linksHtml}</ul>
                            </section>
                            `;
                        })
                        .join('');
                    return `
                    <div class="carrera" id="${carrera.title.toLowerCase().replace(/\s/g, '-')}">
                        <h1>${carrera.title}</h1>
                        <div class="contenedor-secciones">${sectionsHtml}</div>
                    </div>
                    `;
                })
                .join('');

            sectionsPlaceholder.innerHTML = sectionsHtml;
        })
        .catch(error => {
            console.error("Error al cargar los datos:", error);
        });
}

// Función para realizar la búsqueda y desplazamiento
function buscarCarrera() {
    const searchInput = document.getElementById('search-input');
    const carreraName = searchInput.value.trim().toUpperCase(); // Convierte el texto a mayúsculas
    
    // Buscar la carrera en el contenido generado dinámicamente
    const carreraSections = document.querySelectorAll('.carrera');
    for (const section of carreraSections) {
        const sectionTitle = section.querySelector('h1');
        if (sectionTitle && sectionTitle.textContent.trim().toUpperCase() === carreraName) {
            // La carrera fue encontrada, realiza un desplazamiento suave hacia la sección
            window.scrollTo({
                top: section.offsetTop,
                behavior: 'smooth'
            });
            return;
        }
    }

    // Si no se encontró la carrera, muestra un mensaje o realiza alguna acción
    console.log('Carrera no encontrada');
}

// Agregar un evento al botón de búsqueda
window.addEventListener('load', function() {
    const searchButton = document.getElementById('search-button');
    searchButton.addEventListener('click', buscarCarrera);
    
    // Cargar las carreras cuando se cargue la página
    loadCarrerasTemplate();
});
