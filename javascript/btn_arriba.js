//FUNCION PARA BOTON DE IR ARRIBA
$(document).ready(function() {
    // Mostrar u ocultar el enlace "Ir arriba" según el desplazamiento vertical
    $(window).scroll(function() {
        if ($(this).scrollTop() > 100) {
            $('#ir-arriba').addClass('mostrar');
        } else {
            $('#ir-arriba').removeClass('mostrar');
        }
    });

    // Desplazarse suavemente al hacer clic en el enlace "Ir arriba"
    $('#ir-arriba').click(function() {
        $('html, body').animate({ scrollTop: 0 }, 'slow');
        return false;
    });
});