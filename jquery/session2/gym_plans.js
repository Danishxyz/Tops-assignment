
$('.view-benefits').click(function () {

    $(this).next('.benefits').stop(true, true).slideToggle();

});

$('#show-offer').click(function () {

    $('#offer').stop(true, true).fadeIn(400).delay(2000).fadeOut(400);

});

$('#book-trial').click(function () {

    $('#trial-box').stop(true, true).fadeIn();

});

$('#close-trial').click(function (event) {

    event.preventDefault();

    $('#trial-box').hide();

});
