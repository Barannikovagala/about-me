<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <title>PHP: условия и циклы</title>
</head>
<body>

<h1>Практика PHP</h1>

<h2>Задача 1. Проверка числа</h2>
<?php
$numbers = [15, -10, 0];

foreach ($numbers as $number) {
    echo "Число: " . $number . " — ";

    if ($number > 0) {
        echo "Число положительное";
    } elseif ($number < 0) {
        echo "Число отрицательное";
    } else {
        echo "Число равно нулю";
    }

    echo "<br>";

    if ($number % 2 == 0) {
        echo "Чётное";
    } else {
        echo "Нечётное";
    }

    echo "<br><br>";
}
?>
<h2>Задача 2. Оценка</h2>
<?php
$scores = [-5, 0, 59, 60, 74, 75, 89, 90, 100, 120];

foreach ($scores as $score) {
    echo "Баллы: " . $score . " — ";

    if ($score < 0 || $score > 100) {
        echo "Ошибка: баллы от 0 до 100";
    } elseif ($score >= 90) {
        echo "Оценка: 5";
    } elseif ($score >= 75) {
        echo "Оценка: 4";
    } elseif ($score >= 60) {
        echo "Оценка: 3";
    } else {
        echo "Оценка: 2";
    }

    echo "<br>";
}
?>

<h2>Задача 3. Циклы</h2>
<?php
echo "Числа от 1 до 10:<br>";
for ($i = 1; $i <= 10; $i++) {
    echo $i . " ";
}

echo "<br><br>Обратный отсчёт:<br>";
$i = 5;
while ($i >= 1) {
    echo $i . "<br>";
    $i--;
}

echo "<br>Числа от 1 до 20:<br>";
for ($i = 1; $i <= 20; $i++) {
    echo $i . " ";
}

echo "<br><br>Чётные числа от 2 до 20:<br>";
for ($i = 2; $i <= 20; $i += 2) {
    echo $i . " ";
}

echo "<br><br>";
$sum = 0;
for ($i = 1; $i <= 10; $i++) {
    $sum = $sum + $i;
}
echo "Сумма: " . $sum;

echo "<br><br>Таблица умножения на 5:<br>";
for ($i = 1; $i <= 10; $i++) {
    echo "5 × " . $i . " = " . (5 * $i) . "<br>";
}
?>

<h2>Задача 4. Массивы</h2>
<?php
$subjects = [
    "Математика",
    "Информатика",
    "Физика"
];

$subjects[] = "История";

echo "Первый предмет: " . $subjects[0] . "<br>";
echo "Второй предмет: " . $subjects[1] . "<br>";
echo "Третий предмет: " . $subjects[2] . "<br>";
echo "Четвёртый предмет: " . $subjects[3] . "<br>";
echo "Количество предметов: " . count($subjects);
?>

<h2>Задача 5. Список предметов</h2>
<?php
$subjects = [
    "Математика",
    "Информатика",
    "Физика",
    "История",
    "Химия"
];

echo "<ul>";
foreach ($subjects as $subject) {
    echo "<li>" . $subject . "</li>";
}
echo "</ul>";

$grades = [5, 4, 3, 5, 4];

echo "Оценки:<br>";
foreach ($grades as $grade) {
    echo $grade . "<br>";
}

$sum = 0;
foreach ($grades as $grade) {
    $sum = $sum + $grade;
}
echo "Сумма оценок: " . $sum;
?>

<h2>Успеваемость студента</h2>
<?php
$student = "Иван";
$grades = [5, 4, 3, 5, 4];

echo "Имя студента: " . $student . "<br>";

echo "Оценки:<br>";
foreach ($grades as $grade) {
    echo $grade . "<br>";
}

$count = count($grades);
echo "Количество оценок: " . $count . "<br>";

$sum = 0;
foreach ($grades as $grade) {
    $sum = $sum + $grade;
}
echo "Сумма оценок: " . $sum . "<br>";

$average = $sum / count($grades);
echo "Средний балл: " . number_format($average, 2, '.', '') . "<br>";

if ($average >= 3.5 && !in_array(2, $grades)) {
    echo "Зачёт";
} else {
    echo "Незачёт";
}

echo "<br><br>Дополнительная проверка:<br>";
$grades = [3, 2, 4, 3, 3];
$sum = 0;

foreach ($grades as $grade) {
    $sum = $sum + $grade;
}

$average = $sum / count($grades);
echo "Средний балл: " . number_format($average, 2, '.', '') . "<br>";

if ($average >= 3.5 && !in_array(2, $grades)) {
    echo "Зачёт";
} else {
    echo "Незачёт";
}
?>

</body>
</html>
