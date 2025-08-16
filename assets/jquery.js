    /* Accordion */
var accordionItem = $('.accordion-item')
    $('.accordion-titulo').click(function() {
    var item = $(this).parent('.accordion-item');
    var icon = $(this).find('i');
        // Verifica se o item já está ativo
    if(item.hasClass('accordion-item_active')) {
        // Fechar o item
        item.removeClass('accordion-item_active');
        icon.removeClass('bi-dash-circle-fill').addClass('bi-plus-circle-fill');
    } else {
        // Fechar todos os outros
        $('.accordion-item').removeClass('accordion-item_active');
        $('.accordion-titulo i').removeClass('bi-dash-circle-fill').addClass('bi-plus-circle-fill');
        // Abrir o clicado
        item.addClass('accordion-item_active');
        icon.removeClass('bi-plus-circle-fill').addClass('bi-dash-circle-fill');
    }
});

    /* Menu Hamburguer */
function menuOnClick() {
  document.getElementById("menu-bar").classList.toggle("change");
  document.getElementById("nav").classList.toggle("change");
  document.getElementById("menu-bg").classList.toggle("change-bg");
}