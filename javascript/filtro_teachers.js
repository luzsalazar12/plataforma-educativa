// $('.mensaje-sin-resultado').hide();

$(document).ready(function () {
    // Función para filtrar por término de búsqueda
    const noResultMessage = $('.mensaje-sin-resultado');

    function filtrarPorTermino(termino) {

        let hayCoincidencias = false;

        // Recorremos cada elemento con la clase .teachers
        $('.teachers').each(function () {
            const asignatura = $(this).find('.teachers-title').text().toLowerCase(); // Obtiene el contenido de asignatura en minúsculas

            if (asignatura.includes(termino.toLowerCase())) {
                $(this).show(); // Mostramos el elemento si hay coincidencia
                hayCoincidencias = true;
            } else {
                $(this).hide(); // Ocultamos el elemento si no hay coincidencia
            }
        });

        // Mostrar u ocultar el mensaje según si hay coincidencias o no
        if (hayCoincidencias) {
            noResultMessage.hide();
        } else {
            noResultMessage.show();
        }
    }

    // Evento para detectar cambios en la barra de búsqueda
    $('.buscarAsignatura').on('input', function () {
        const terminoBusqueda = $(this).val();// Obtiene el valor de la barra de búsqueda
        filtrarPorTermino(terminoBusqueda);
    });
    filtrarPorTermino(); // Llamar inicialmente a la función de filtrado sin término de búsqueda
    noResultMessage.hide(); // Ocultar el mensaje de "sin resultados" inicialmente
});