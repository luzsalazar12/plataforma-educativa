//ESTA PLANTILLA SIRVE PARA APLICAR LAS FUNCIONES A LOS FILTROS DE LOS DOCUMENTOS DE MATERIAS

$(document).ready(function() {
    // Maneja el clic en los botones de filtro
    $('.filtro').click(function() {
        var tipoFiltro = $(this).data('tipo');
        // Ocultar el mensaje vacío inicialmente
        $('.mensaje-vacio').hide();
        // Ocultar todos los contenedores
        $('.rectangulo').hide();
        // Mostrar los contenedores que coinciden con el tipo de filtro
        if (tipoFiltro === 'todos') {
            $('.rectangulo').show();
        } else {
            var elementosFiltrados = $('.rectangulo[data-tipo="' + tipoFiltro + '"]');
            if (elementosFiltrados.length === 0) {
                // Mostrar el mensaje si no hay elementos que coincidan con el filtro
                $('.mensaje-vacio').show();
            } else {
                elementosFiltrados.show();
            }
        }
    });
});
// Supongamos que tienes una función para mostrar el mensaje
function mostrarMensajeVacio() {
    var mensaje = document.querySelector('.mensaje-vacio');
    var body = document.querySelector('.body2');

    mensaje.classList.add('visible');
    body.classList.add('mensaje-visible');
}

// Supongamos que tienes una función para ocultar el mensaje
function ocultarMensajeVacio() {
    var mensaje = document.querySelector('.mensaje-vacio');
    var body = document.querySelector('.body2');

    mensaje.classList.remove('visible');
    body.classList.remove('mensaje-visible');
}
