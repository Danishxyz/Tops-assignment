
let products = JSON.parse($('#product-data').text());

console.log("Total Products:", products.length);

$('#search-box').keyup(function () {

    let searchText = $(this).val().trim().toLowerCase();
    $('#suggestions').empty();
    $('#product-card').hide();
    if (searchText.length < 2) {
        return;
    }

    let filteredProducts = products.filter(function (product) {
        return product.name.toLowerCase().includes(searchText);
    });

    let suggestions = filteredProducts.slice(0, 5);

    if (suggestions.length === 0) {
        $('#suggestions').append(
            '<li class="no-result">No product found</li>'
        );
        return;
    }

    suggestions.forEach(function (product) {
        $('#suggestions').append(
            $('<li>')
                .text(product.name)
                .attr('data-id', product.id)
        );
    });
});

$('#suggestions').on('click', 'li', function () {

    if ($(this).hasClass('no-result')) {
        return;
    }

    let productId = Number($(this).attr('data-id'));

    let selectedProduct = products.find(function (product) {
        return product.id === productId;
    });

    $('#search-box').val(selectedProduct.name);

    $('#suggestions').hide();

    $('#product-card').html(

        '<h2>' + selectedProduct.name + '</h2>' +

        '<p>Category: ' + selectedProduct.category + '</p>' +

        '<p>Price: ₹' + selectedProduct.price + '</p>'

    );

    $('#product-card').show();

});
