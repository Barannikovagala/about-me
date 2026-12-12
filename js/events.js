console.log('Обработчики событий подключены');
// Задача 1. Обработка нажатия
const helloBtn = document.querySelector('#hello-btn');
const helloResult = document.querySelector('#hello-result');

helloBtn.addEventListener('click', function () {
    helloResult.textContent = 'Привет, студент!';
    helloResult.style.color = 'green';
    helloBtn.textContent = 'Уже нажато';
});
// Задача 2. Счётчик
let count = 0;

const counter = document.querySelector('#counter');
const plusBtn = document.querySelector('#plus-btn');
const minusBtn = document.querySelector('#minus-btn');
const resetBtn = document.querySelector('#reset-btn');

plusBtn.addEventListener('click', function () {
    count = count + 1;
    counter.textContent = count;
});

minusBtn.addEventListener('click', function () {
    count = count - 1;
    counter.textContent = count;
});

resetBtn.addEventListener('click', function () {
    count = 0;
    counter.textContent = count;
});
const plusFiveBtn = document.querySelector('#plus-five-btn');

plusFiveBtn.addEventListener('click', function () {
    count = count + 5;
    counter.textContent = count;
});
// Задача 3. Приветствие пользователя
const nameInput = document.querySelector('#name-input');
const nameResult = document.querySelector('#name-result');

nameInput.addEventListener('input', function () {
    const userName = nameInput.value;
    nameResult.textContent += ' Количество символов: ' + userName.length;

    if (userName.trim() === '') {
        nameResult.textContent = 'Баранникова Галина';
    } else {
        nameResult.textContent = 'Привет, ' + userName + '!';
    }
});// Задача 4. Переключение цвета блока
const colorBox = document.querySelector('#color-box');
const colorBtn = document.querySelector('#color-btn');

let isBlue = false;

colorBtn.addEventListener('click', function () {
    if (isBlue === false) {
        colorBox.style.backgroundColor = 'lightgreen';
        colorBox.style.color = 'darkgreen';
        colorBox.textContent = 'Цвет включён';
        isBlue = true;
    } else {
        colorBox.style.backgroundColor = 'white';
        colorBox.style.color = 'black';
        colorBox.textContent = 'Цвет выключен';
        isBlue = false;
    }
});
// Задача 5. Проверка формы
const feedbackForm = document.querySelector('#feedback-form');

const feedbackName = document.querySelector('#feedback-name');

const formResult = document.querySelector('#form-result');

feedbackForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const userName = feedbackName.value.trim();

    if (userName === '') {
        formResult.textContent = 'Ошибка: введите имя';
        formResult.style.color = 'red';
    } else {
        formResult.textContent = `Спасибо, ${userName}! Данные проверены.`;
        formResult.style.color = 'green';
    }
});
// Задача 6. Калькулятор

const num1 = document.querySelector('#num1');
const num2 = document.querySelector('#num2');

const calculatorResult = document.querySelector('#calculator-result');

const addBtn = document.querySelector('#add-btn');
const subtractBtn = document.querySelector('#subtract-btn');
const multiplyBtn = document.querySelector('#multiply-btn');
const divideBtn = document.querySelector('#divide-btn');

addBtn.addEventListener('click', function () {
    const result = Number(num1.value) + Number(num2.value);
    calculatorResult.textContent = 'Результат: ' + result;
});

subtractBtn.addEventListener('click', function () {
    const result = Number(num1.value) - Number(num2.value);
    calculatorResult.textContent = 'Результат: ' + result;
});

multiplyBtn.addEventListener('click', function () {
    const result = Number(num1.value) * Number(num2.value);
    calculatorResult.textContent = 'Результат: ' + result;
});

divideBtn.addEventListener('click', function () {
    const result = Number(num1.value) / Number(num2.value);
    calculatorResult.textContent = 'Результат: ' + result;
});