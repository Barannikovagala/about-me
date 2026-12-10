console.log('Скрипт подключён');

// Задача 1. Визитка в консоли

// Создаём константу fullName и сохраняем в ней имя и фамилию
const fullName = 'Баранникова Галина';

// Создаём константу group и сохраняем название учебной группы
const group = 'ИС-2к-25';

// Создаём переменную pagesCount со значением 5
// Используем let, потому что количество страниц будет изменяться
let pagesCount = 5;

// Создаём константу isStudent с логическим значением true
// true означает, что человек является студентом
const isStudent = true;

// Выводим в консоль слово "Имя:" и значение переменной fullName
// Оператор + соединяет две строки
console.log('Имя: ' + fullName);

// Выводим группу и количество страниц сайта
// Обратные кавычки позволяют вставлять переменные через ${}
console.log(`Группа: ${group}, страниц на сайте: ${pagesCount}`);

// Увеличиваем количество страниц на 1
// Было 5, после выполнения этой строки станет 6
pagesCount = pagesCount + 1;

// Выводим обновлённое количество страниц
// Теперь значение pagesCount равно 6
console.log(`После доработки страниц: ${pagesCount}`);

// Выводим слово "Студент:" и логическое значение isStudent
// Запятая позволяет передать несколько значений в console.log()
console.log('Студент:', isStudent);


// Задача 2. Типы данных

// Пояснения:
// typeof — это тип значения
// number — числовое значение
// string — строка, текст
// boolean — true или false
// undefined — значение отсутствует

console.log(typeof 42);
console.log(typeof 'текст');
console.log(typeof true);
let notSet;
console.log(typeof notSet);
console.log('5' + 5);
console.log('5' - 2);
console.log(5 + 5);
console.log(Number('12') + 3);
console.log(Number('abc'));


// Задача 3. Арифметика

// + — сложение
// - — вычитание
// * — умножение
// / — деление
// % — остаток от деления
// ** — возведение в степень

const width = 8;
const height = 5;
console.log('Площадь:', width * height);
console.log('Периметр:', 2 * (width + height));

// Оценка студента
// Добавьте ещё 2 оценки
const mark1 = 5;
const mark2 = 4;
const mark3 = 5;
const average = (mark1 + mark2 + mark3) / 3;
console.log('Средний балл:', average.toFixed(2));

const totalMinutes = 135;
const hours = Math.floor(totalMinutes / 60);
const minutes = totalMinutes % 60;
console.log(`${totalMinutes} минут = ${hours} ч ${minutes} мин`);

// Расчёт скидки
const price = 1200;
const discount = price * 15 / 100;
const discountedPrice = price - discount;
console.log('Размер скидки:', discount);
console.log('Цена со скидкой:', discountedPrice);


// Задача 4. Строки

// Свойство .length показывает количество символов в строке, включая пробелы.
const city = ' Чебоксары ';
console.log(city.length); // выводится длина текста
console.log(city.trim()); // Метод trim() удаляет пробельные символы в начале и конце строки.
console.log(city.trim().toUpperCase()); // toUpperCase() переводит буквы в верхний регистр.

const text = 'Практика по веб-разработке';
console.log(text.slice(0, 8));
// Метод slice() извлекает часть строки.
// 0 — начальный индекс (включается).
// 8 — конечный индекс (не включается).
console.log(text.includes('веб')); // Проверяет, встречается ли текст внутри строки.

const greeting = `Привет, ${fullName}! Добро пожаловать на сайт.`;
console.log(greeting);
// ===== Пара 23: условия и циклы =====
// Задача 5. Чётное или нечётное, знак числа
/*
const number = 17;

if (number % 2 === 0) {
    console.log(number + ' — чётное');
} else {
    console.log(number + ' — нечётное');
}

if (number > 0) {
    console.log('Положительное');
} else if (number < 0) {
    console.log('Отрицательное');
} else {
    console.log('Ноль');
}
 */
/*
const userNumber = Number(prompt('Введите целое число'));

if (Number.isNaN(userNumber)) {
    console.log('Это не число');
} else if (userNumber % 2 === 0) {
    console.log(userNumber + ' — чётное');
} else {
    console.log(userNumber + ' — нечётное');
}
    */
   // Задача 6. Оценка по баллам

const score = 78;
let mark;

if (score < 0 || score > 100) {
    console.log('Баллы должны быть от 0 до 100');
} else if (score >= 90) {
    mark = 5;
} else if (score >= 75) {
    mark = 4;
} else if (score >= 60) {
    mark = 3;
} else {
    mark = 2;
}

if (score >= 0 && score <= 100) {
    console.log(`Баллов: ${score}, оценка: ${mark}`);
}
console.log(5 === '5'); 
console.log(5 == '5'); 
// Задача 7. День недели

const dayNumber = 3;
let dayName;

switch (dayNumber) {
    case 1:
        dayName = 'понедельник';
        break;
    case 2:
        dayName = 'вторник';
        break;
    case 3:
        dayName = 'среда';
        break;
    case 4:
        dayName = 'четверг';
        break;
    case 5:
        dayName = 'пятница';
        break;
    case 6:
        dayName = 'суббота';
        break;
    case 7:
        dayName = 'воскресенье';
        break;
    default:
        dayName = 'такого дня нет';
}

console.log(`День ${dayNumber}: ${dayName}`);

const isWeekend = dayNumber === 6 || dayNumber === 7;
console.log('Выходной:', isWeekend);
const month = 5;
let season;

switch (month) {
    case 12:
    case 1:
    case 2:
        season = 'зима';
        break;
    case 3:
    case 4:
    case 5:
        season = 'весна';
        break;
    case 6:
    case 7:
    case 8:
        season = 'лето';
        break;
    case 9:
    case 10:
    case 11:
        season = 'осень';
        break;
    default:
        season = 'такого месяца нет';
}

console.log(season);
// Задача 8. Циклы

for (let i = 1; i <= 10; i++) {
    console.log(`7 × ${i} = ${7 * i}`);
}

// Создаём константу n со значением 5
const n = 5;
let sum = 0;
let k = 1;

while (k <= n) {
    sum = sum + k;
    k = k + 1;
}

console.log(`Сумма чисел от 1 до ${n}: ${sum}`);
for (let i = 1; i <= 10; i++) {
    if (i === 3) {
        continue;
    }

    if (i === 8) {
        break;
    }

    console.log(i);
}
// Таблица умножения на 8

for (let i = 1; i <= 10; i++) {
    console.log(`8 × ${i} = ${8 * i}`);
}