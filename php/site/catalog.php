=<?php
require_once __DIR__ . '/functions.php';
include __DIR__ . '/header.php';
?>
<h2>Каталог</h2>
<?php
$products = array(
    array('name' => 'Мышь', 'price' => 1200, 'quantity' => 2),
    array('name' => 'Клавиатура', 'price' => 2500, 'quantity' => 3),
    array('name' => 'Коврик', 'price' => 500, 'quantity' => 4),
    array('name' => 'Наушники', 'price' => 1000, 'quantity' => 2)
);

foreach ($products as $product) {
    $total = getTotal($product['price'], $product['quantity']);
    echo '<h3>' . htmlspecialchars($product['name'], ENT_QUOTES, 'UTF-8') . '</h3>';
    echo '<p>Цена: ' . $product['price'] . ' руб.</p>';
    echo '<p>Количество: ' . $product['quantity'] . '</p>';
    echo '<p>Итого: ' . $total . ' руб.</p>';
    echo '<p>Со скидкой 10%: ' . getDiscountPrice(getTotal($product['price'], $product['quantity'])) . ' руб.</p>';
}

$grandTotal = 0;
foreach ($products as $product) {
    $grandTotal += getTotal($product['price'], $product['quantity']);
}
echo '<h3>Общая стоимость каталога: ' . $grandTotal . ' руб.</h3>';
?>
<?php include __DIR__ . '/footer.php'; ?>
