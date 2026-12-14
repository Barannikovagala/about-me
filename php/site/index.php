<?php
require_once __DIR__ . '/functions.php';
include __DIR__ . '/header.php';
?>
<h2>Главная страница</h2>
<p>Я изучаю функции и подключение PHP-файлов.</p>
<p><?php echo greet('Галина'); ?></p>
<p>Площадь 8 x 5: <?php echo rectangleArea(8, 5); ?></p>

<h2>Проверка функций</h2>
<?php
    echo 'Всего: ' . getTotal(1500, 3) . ' руб.<br>';
    echo 'Со скидкой: ' . getDiscountPrice(4500) . ' руб.';
?>

<h2>Карточка товара</h2>
<?php
$product = array(
    'name' => 'Клавиатура',
    'price' => 2500,
    'quantity' => 4,
    'category' => 'Аксессуары'
);
echo 'Название: ' . $product['name'] . '<br>';
echo 'Цена: ' . $product['price'] . ' руб.<br>';
echo 'Количество: ' . $product['quantity'] . '<br>';
echo 'Категория: ' . $product['category'] . '<br>';
echo 'Итого: ' . getTotal($product['price'], $product['quantity']) . ' руб.';
?>

<h2>Вторая карточка товара</h2>
<?php
$secondProduct = array(
    'name' => 'Мышь',
    'price' => 1200,
    'quantity' => 2
);
echo 'Название: ' . $secondProduct['name'] . '<br>';
echo 'Цена: ' . $secondProduct['price'] . ' руб.<br>';
echo 'Количество: ' . $secondProduct['quantity'] . '<br>';
echo 'Итого: ' . getTotal($secondProduct['price'], $secondProduct['quantity']) . ' руб.';
?>
<?php include __DIR__ . '/footer.php'; ?>
