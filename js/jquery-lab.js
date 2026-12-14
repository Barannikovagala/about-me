console.log('jQuery подключена'); 
console.log('Версия:', $.fn.jquery); 
// Задача 1. Изменение текста

$('#change-btn').click(function () {

    $('#message').text('Я изучаю jQuery');

    $('#message').css('color', 'green');

    $('#message').css('font-size', '20px');

});
// Задача 2. Скрытие и показ

$('#hide-btn').click(function () {
    $('#info-box').hide();
});

$('#show-btn').click(function () {
    $('#info-box').show();
});

$('#toggle-btn').click(function () {
    $('#info-box').toggle();
});
// Задача 3. Работа с input

$('#hello-btn').click(function () {

    const name = $('#name-input').val().trim();

    if (name.length < 2) {
        $('#hello-result')
            .text('Введите имя')
            .css('color', 'red');
    } else {
        $('#hello-result')
            .text('Привет, ' + name + '!')
            .css('color', 'green');
    }

});
// Задача 4. AJAX

$('#load-btn').click(function () {

    $('#users').text('Загрузка...');

    $.ajax({
        url: 'https://jsonplaceholder.typicode.com/users',
        method: 'GET',

        success: function (users) {

            $('#users').empty();

            for (const user of users) {

                const card = $('<div>').addClass('card');

                $('<h3>').text(user.name).appendTo(card);

                $('<p>').text(user.email).appendTo(card);

                $('<p>').text(user.phone).appendTo(card);

                $('<p>').text(user.address.city).appendTo(card);

                $('#users').append(card);
            }

            $('#users').prepend(
                $('<p>').text('Количество пользователей: ' + users.length)
            );

        },

        error: function () {
            $('#users').text('Ошибка загрузки');
        }

    });

});
// Итоговое задание. Информация о курсе

$('#discipline').text('JavaScript и jQuery');

$('#group').text('Группа: ИС-2К-25');

$('#student').text('Студент: Баранникова Галина');

$('#course-btn').click(function () {
    $('#course-info').toggle();
});