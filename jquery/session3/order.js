
// Function to update price and total

function updateTotal() {

    let price = Number($('#plan').val());

    let days = Number($('#days').val());

    // Get selected plan name
    let plan = $('#plan option:selected').text().split(' - ')[0];

    // Display price per day
    $('#price').text('Price per day: ₹' + price);


    // Validate days
    if ($('#days').val() === '' || days < 1 || days > 30 || !Number.isInteger(days)) {

        $('#total').text('Enter days from 1 to 30');

        $('#total').css({
            'color': 'black',
            'font-weight': 'normal'
        });

        $('#bulk').html('');

        return;
    }


    // Calculate total
    let total = price * days;

    $('#total').text('Total: ₹' + total);


    // Bulk order condition
    if (total >= 2000) {

        $('#total').css({
            'color': 'green',
            'font-weight': 'bold'
        });

        $('#bulk').html('<strong>Bulk order: 5% off at delivery</strong>');

    }
    else {

        $('#total').css({
            'color': 'black',
            'font-weight': 'normal'
        });

        $('#bulk').html('');

    }

}


// Change plan
$('#plan').change(function () {

    updateTotal();

});


// Change days
$('#days').keyup(function () {

    updateTotal();

});


// Add to Order button
$('#add-order').click(function () {

    let price = Number($('#plan').val());

    let days = Number($('#days').val());

    let plan = $('#plan option:selected').text().split(' - ')[0];


    // Validate days
    if ($('#days').val() === '' || days < 1 || days > 30 || !Number.isInteger(days)) {

        $('#error').text('Please enter days from 1 to 30');

        return;
    }


    // Calculate total
    let total = price * days;


    // Clear error message
    $('#error').text('');


    // Append order to list
    $('#order-list').append(
        '<li>' + plan + ' x ' + days + ' days - ₹' + total + '</li>'
    );

});


// Clear Order button
$('#clear-order').click(function () {

    $('#order-list').empty();

    $('#error').text('');

});


// Initial calculation
updateTotal();
