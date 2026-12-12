console.log('Проверка формы подключена');

// ==============================
// ЗАДАЧА 1. ПРОВЕРКА ИМЕНИ
// ЗАДАЧА 2. ПРОВЕРКА EMAIL И ПАРОЛЯ
// ==============================

const form = document.querySelector('#registration-form');

const nameInput = document.querySelector('#student-name');
const emailInput = document.querySelector('#student-email');
const passwordInput = document.querySelector('#student-password');

const result = document.querySelector('#result');

form.addEventListener('submit', function (event) {

    event.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;

    // Проверка имени

    if (name === '') {
        result.textContent = 'Введите имя';
        result.className = 'error';
        return;
    }

    if (name.length < 2) {
        result.textContent = 'Имя слишком короткое';
        result.className = 'error';
        return;
    }

    if (name.length > 30) {
        result.textContent = 'Имя слишком длинное';
        result.className = 'error';
        return;
    }

    // Проверка email

    if (email === '') {
        result.textContent = 'Введите email';
        result.className = 'error';
        return;
    }

    if (!email.includes('@') || !email.includes('.')) {
        result.textContent = 'Неверный email';
        result.className = 'error';
        return;
    }

    // Проверка пароля

    if (password.length < 6 || password.trim() === '') {
        result.textContent = 'Пароль слишком короткий';
        result.className = 'error';
        return;
    }

    // Успешная проверка

    result.textContent =
        `Данные проверены. Пользователь: ${name}, Email: ${email}`;

    result.className = 'success';

});

// ==============================
// ЗАДАЧА 3. LOCALSTORAGE
// СОХРАНЕНИЕ ИМЕНИ
// ==============================

const saveBtn = document.querySelector('#save-name');
const showBtn = document.querySelector('#show-name');
const deleteBtn = document.querySelector('#delete-name');

const savedResult = document.querySelector('#saved-result');

// Сохранить имя

saveBtn.addEventListener('click', function () {

    const name = nameInput.value.trim();

    if (name === '') {
        savedResult.textContent = 'Сначала введите имя';
        return;
    }

    localStorage.setItem('studentName', name);

    savedResult.textContent = 'Имя сохранено';

});

// Показать имя

showBtn.addEventListener('click', function () {

    const name = localStorage.getItem('studentName');

    if (name === null) {
        savedResult.textContent = 'Имя не сохранено';
    } else {
        savedResult.textContent = 'Ваше имя: ' + name;
    }

});

// Удалить имя

deleteBtn.addEventListener('click', function () {

    localStorage.removeItem('studentName');

    savedResult.textContent = 'Имя удалено';

});

// ==============================
// САМОСТОЯТЕЛЬНАЯ РАБОТА
// СОХРАНЕНИЕ ГРУППЫ
// ==============================

const groupInput = document.querySelector('#student-group');

const saveGroupBtn = document.querySelector('#save-group');
const showGroupBtn = document.querySelector('#show-group');

const groupResult = document.querySelector('#group-result');

// Сохранить группу

saveGroupBtn.addEventListener('click', function () {

    const group = groupInput.value.trim();

    if (group === '') {
        groupResult.textContent = 'Введите название группы';
        return;
    }

    localStorage.setItem('studentGroup', group);

    groupResult.textContent = 'Группа сохранена';

});

// Показать группу

showGroupBtn.addEventListener('click', function () {

    const group = localStorage.getItem('studentGroup');

    if (group === null) {
        groupResult.textContent = 'Группа не сохранена';
    } else {
        groupResult.textContent = 'Ваша группа: ' + group;
    }

});

// ==============================
// ЗАДАЧА 4. ПЕРЕКЛЮЧЕНИЕ ТЕМЫ
// ==============================

const themeBtn = document.querySelector('#theme-btn');
const themeResult = document.querySelector('#theme-result');

//проверяем сохранённую тему

const theme = localStorage.getItem('theme');

if (theme === 'dark') {
    document.body.classList.add('dark');
    themeResult.textContent = 'Тёмная тема включена';
} else {
    themeResult.textContent = 'Светлая тема включена';
}

// Переключаем тему

themeBtn.addEventListener('click', function () {

    document.body.classList.toggle('dark');

    if (document.body.classList.contains('dark')) {

        localStorage.setItem('theme', 'dark');

        themeResult.textContent = 'Тёмная тема включена';

    } else {

        localStorage.setItem('theme', 'light');

        themeResult.textContent = 'Светлая тема включена';

    }

});

// ==============================
// ИТОГОВАЯ РАБОТА
// МОИ НАСТРОЙКИ
// ==============================

const languageInput = document.querySelector('#favorite-language');

const saveLanguageBtn = document.querySelector('#save-language');
const loadLanguageBtn = document.querySelector('#load-language');
const clearLanguageBtn = document.querySelector('#clear-language');

const languageResult = document.querySelector('#language-result');

// Сохранить язык

saveLanguageBtn.addEventListener('click', function () {

    const language = languageInput.value.trim();

    if (language === '') {
        languageResult.textContent = 'Введите язык программирования';
        return;
    }

    localStorage.setItem('favoriteLanguage', language);

    languageResult.textContent = 'Язык программирования сохранён';

});

// Загрузить язык

loadLanguageBtn.addEventListener('click', function () {

    const language = localStorage.getItem('favoriteLanguage');

    if (language === null) {

        languageResult.textContent = 'Сохранённый язык не найден';

    } else {

        languageInput.value = language;

        languageResult.textContent = 'Ваш любимый язык: ' + language;

    }

});

// Очистить язык

clearLanguageBtn.addEventListener('click', function () {

    localStorage.removeItem('favoriteLanguage');

    languageInput.value = '';

    languageResult.textContent = 'Сохранённый язык удалён';

});