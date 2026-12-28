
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
    fetch('https://jsonplaceholder.typicode.com/posts?_limit=6')
        .then(function (response) {
            if (!response.ok) {
                throw new Error('Network error');
            }
            return response.json();
        })
        .then(function (data) {
            displayNotices(data);
        })
        .catch(function () {
            $('#notice-area').text(
                'Could not load notices. Check your internet.'
            );
        });
});

$('#block-filter').change(function () {
    let value = $(this).val();
    let url = 'https://jsonplaceholder.typicode.com/posts';
    if (value !== 'all') {
        url += '?userId=' + value;
    }
    $('#notice-area').text('Loading notices...');
    fetch(url)
        .then(function (response) {
            if (!response.ok) {
                throw new Error('Network error');
            }
            return response.json();
        })
        .then(function (data) {
            displayNotices(data);
        })
        .catch(function () {
            $('#notice-area').text(
                'Could not load notices. Check your internet.'
            );
        });
});