// Función para crear el pie de página
function createFooter() {
    const footer = document.createElement("footer");
    footer.setAttribute("id", "footer-container"); // Agregar el ID al elemento footer
    
    // Estructura del pie de página
    footer.innerHTML = `
        <div class="footer-content">
            <div class="footer-section">
                <h2>Contacto</h2>
                <p>Correo: info@example.com</p>
                <p>Teléfono: +123 456 7890</p>
            </div>
            <div class="footer-section">
                <h2>Enlaces</h2>
                <ul>
                    <li><a href="#">Términos y Condiciones</a></li>
                    <li><a href="#">Política de Privacidad</a></li>
                    <li><a href="#">Aviso Legal</a></li>
                </ul>
            </div>
            <div class="footer-section">
                <h2>Síguenos</h2>
                <a href="#" class="social-icon"><img src="imagenes/iconos/facebook.svg" alt="Facebook"></a>
                <a href="#" class="social-icon"><img src="imagenes/iconos/whatsapp.svg" alt="whatsapp"></a>
                <a href="#" class="social-icon"><img src="imagenes/iconos/instagram.svg" alt="instagram"></a>
            </div>
        </div>
        <div class="footer-bottom">
            <p>&copy; ${new Date().getFullYear()} Compartiendo Conocimiento. Todos los derechos reservados.</p>
        </div>
    `;
    // Agregar el pie de página al documento
    document.body.appendChild(footer);
}

// Llama a la función para crear el pie de página
createFooter();
