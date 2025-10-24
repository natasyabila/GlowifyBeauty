<?php
$products = [
    ["name" => "Glow Serum", "price" => "250000", "category" => "skincare"],
    ["name" => "Matte Lipstick", "price" => "150000", "category" => "makeup"],
    ["name" => "Rose Perfume", "price" => "450000", "category" => "fragrance"]
];

header('Content-Type: application/json');
echo json_encode($products);
?>