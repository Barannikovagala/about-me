console.log('DOM подключён');
// Задача 1. Изменение текста
const mainTitle = document.querySelector('#main-title');
mainTitle.textContent = 'Практическая работа — Баранникова Галина';
const message = document.querySelector('#message');
message.textContent = 'Теперь я умею менять содержимое страницы!';
const mainStudent = document.querySelector('#main-student');
mainStudent.textContent = 'ИC-2К-25';

console.log(mainTitle.textContent);
// Задача 2. Электронная визитка
const studentName = 'Баранникова Галина';
const studentGroup = 'ИС-2К-25';

document.querySelector('#student-name').textContent = `Студент: ${studentName}`;
document.querySelector('#student-group').textContent = `Группа: ${studentGroup}`;
const studentAge = 18;
document.querySelector('#student-age').textContent = `Возраст: ${studentAge} лет`;

const studentLanguage = 'JavaScript';
document.querySelector('#student-language').textContent = `Любимый язык программирования: ${studentLanguage}`;
// Задача 3. Изменение стилей
const productCard = document.querySelector('#product-card');
productCard.style.backgroundColor = '#e8f4ff';
productCard.style.padding = '20px';
productCard.style.border = '2px solid blue';
productCard.style.borderRadius = '10px';
const productPrice = document.querySelector('#product-price');
productPrice.style.color = 'green';
productPrice.style.fontWeight = 'bold';
// Самостоятельная часть задачи 3
productCard.style.backgroundColor = 'lightyellow';
productCard.style.padding = '20px';
productCard.style.width = '300px';
productPrice.style.fontSize = '24px';
const productName = document.querySelector('#product-name');
productName.style.color = 'blue';
// Задача 4. Работа со списком элементов

const items = document.querySelectorAll('#subjects li');

items.forEach(item => {
    item.style.color = 'blue';
});
console.log('Количество предметов:', items.length);

items[0].textContent = 'Веб-разработка';
items[items.length - 1].style.fontWeight = 'bold';
// Задача 5. Управление классами
const statusText = document.querySelector('#status');

statusText.classList.add('success');
statusText.textContent = 'Статус: выполнено';
/*
statusText.classList.add('warning');
statusText.textContent = 'Статус: ошибка';
*/