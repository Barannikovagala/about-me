<?php
// Сведения о студенте
$studentName = 'Галина';
$group = 'ИС-2К-25';
$course = 2;
$city = 'Чебоксары';

// Товар 1
$product1 = 'Мышь';
$price1 = 1200;
$quantity1 = 2;
$discount1 = 10; // скидка в процентах

$total1 = $price1 * $quantity1;
$discountAmount1 = $total1 * $discount1 / 100;
$finalTotal1 = $total1 - $discountAmount1;

// Товар 2
$product2 = 'Клавиатура';
$price2 = 2500;
$quantity2 = 3;
$discount2 = 10;

$total2 = $price2 * $quantity2;
$discountAmount2 = $total2 * $discount2 / 100;
$finalTotal2 = $total2 - $discountAmount2;

// Товар 3
$product3 = 'Коврик';
$price3 = 500;
$quantity3 = 4;
$discount3 = 5;

$total3 = $price3 * $quantity3;
$discountAmount3 = $total3 * $discount3 / 100;
$finalTotal3 = $total3 - $discountAmount3;

// Дополнительные переменные
$inStock = true;
$rating = 4.7;
?>
<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <title>Карточки товаров</title>
</head>
<body>
    <h1>Магазин — карточки товаров</h1>

    <h2>О разработчике</h2>
    <ul>
        <li>Имя: <?php echo $studentName; ?></li>
        <li>Группа: <?php echo $group; ?></li>
        <li>Курс: <?php echo $course; ?></li>
        <li>Город: <?php echo $city; ?></li>
    </ul>

    <h2>Карточка товара 1</h2>
    <p>Название: <?php echo $product1; ?></p>
    <p>Цена за одну штуку: <?php echo $price1; ?> руб.</p>
    <p>Количество: <?php echo $quantity1; ?></p>
    <p>Общая стоимость без скидки: <?php echo $total1; ?> руб.</p>
    <p>Скидка: <?php echo $discountAmount1; ?> руб. (<?php echo $discount1; ?>%)</p>
    <p>Итоговая стоимость со скидкой: <?php echo $finalTotal1; ?> руб.</p>

    <h2>Карточка товара 2</h2>
    <p>Название: <?php echo $product2; ?></p>
    <p>Цена за одну штуку: <?php echo $price2; ?> руб.</p>
    <p>Количество: <?php echo $quantity2; ?></p>
    <p>Общая стоимость без скидки: <?php echo $total2; ?> руб.</p>
    <p>Скидка: <?php echo $discountAmount2; ?> руб. (<?php echo $discount2; ?>%)</p>
    <p>Итоговая стоимость со скидкой: <?php echo $finalTotal2; ?> руб.</p>

    <h2>Карточка товара 3</h2>
    <p>Название: <?php echo $product3; ?></p>
    <p>Цена за одну штуку: <?php echo $price3; ?> руб.</p>
    <p>Количество: <?php echo $quantity3; ?></p>
    <p>Общая стоимость без скидки: <?php echo $total3; ?> руб.</p>
    <p>Скидка: <?php echo $discountAmount3; ?> руб. (<?php echo $discount3; ?>%)</p>
    <p>Итоговая стоимость со скидкой: <?php echo $finalTotal3; ?> руб.</p>

    <h2>Типы данных</h2>
    <p>Тип и значение переменной product1:</p>
    <?php var_dump($product1); ?>
    <br>
    <p>Тип и значение переменной price1:</p>
    <?php var_dump($price1); ?>
    <br>
    <p>Тип и значение переменной quantity1:</p>
    <?php var_dump($quantity1); ?>
    <br>
    <p>Тип и значение переменной discount1:</p>
    <?php var_dump($discount1); ?>
    <br>
    <p>Наличие товара (inStock):</p>
    <?php var_dump($inStock); ?>
    <br>
    <p>Рейтинг товара (rating):</p>
    <?php var_dump($rating); ?>
</body>
</html>
