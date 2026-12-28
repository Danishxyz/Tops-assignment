
console.log("Total Batches:", $('.batch').length);

$('#show-maths').click(function () {
    $('.batch').hide();
    $('.maths').show();

    checkBatches();
});


$('#show-science').click(function () {
    $('.batch').hide();
    $('.science').show();

    checkBatches();
});

$('#show-english').click(function () {
    $('.batch').hide();
    $('.english').show();

    checkBatches();
});

$('#show-all').click(function () {
    $('.batch').show();

    checkBatches();
});

$('#hide-evening').click(function () {
    $('.batch').show();
    $('li[data-time="evening"]').hide();

    checkBatches();
});

$('#reset').click(function () {
    $('.batch').show();

    checkBatches();
});

$('#show-hindi').click(function () {
    $('.batch').hide();
    $('.hindi').show();

    checkBatches();
});

function checkBatches() {

    if ($('.batch:visible').length === 0) {
        $('#no-batches').show();
    }
    else {
        $('#no-batches').hide();
    }

}
