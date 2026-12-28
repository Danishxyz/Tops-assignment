
function displayNotices(data) {
    $('#notice-area').empty();
    if (data.length === 0) {
        $('#notice-area').text('No notices for this block');
        return;
    }

    $.each(data, function (index, post) {
        let notice = `
            <div class="notice">
                <h3>${post.title}</h3>
                <p>${post.body}</p>
            </div>
        `;
        $('#notice-area').append(notice);
    });
}

$('#load-notices').click(function () {
    $('#notice-area').text('Loading notices...');
    $.ajax({
        url: 'https://jsonplaceholder.typicode.com/posts?_limit=6',
        method: 'GET',
        dataType: 'json'
    })
    .done(function (data) {
        displayNotices(data);
    })

    .fail(function () {
        $('#notice-area').text(
            'Could not load notices. Check your internet.'
        );
    });
});

$('#block-filter').change(function () {
    let value = $(this).val();
    $('#notice-area').text('Loading notices...');
    let url = 'https://jsonplaceholder.typicode.com/posts';
    let requestData = {};
    if (value !== 'all') {
        requestData = {
            userId: value
        };
    }

    $.getJSON(url, requestData, function (data) {
        displayNotices(data);
    })

    .fail(function () {
        $('#notice-area').text(
            'Could not load notices. Check your internet.'
        );
    });
});
