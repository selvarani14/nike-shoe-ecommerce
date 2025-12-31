<?php
header("Content-Type: application/json; charset=utf-8");

$conn = new mysqli("localhost", "root", "", "nike_Store");

$data = json_decode(file_get_contents("php://input"), true);

if ($conn->connect_error) {
  echo json_encode(["success" => false, "message" => "Database connection failed"]);
  exit;
}

$name = $data['name'];
$phone = $data['phone'];
$address = $data['address'];
$cardNumber = $data['cardNumber'];
$expMonth = $data['expMonth'];
$expYear = $data['expYear'];
$cvv = $data['cvv'];

$sql = "INSERT INTO checkout (name, phone, address, card_number, card_expiry_month, card_expiry_year, card_cvv)
        VALUES (?, ?, ?, ?, ?, ?, ?)";

$stmt = $conn->prepare($sql);
$stmt->bind_param("sssssss", $name, $phone, $address, $cardNumber, $expMonth, $expYear, $cvv);

if ($stmt->execute()) {
  echo json_encode(["success" => true, "message" => "Checkout completed successfully."]);
} else {
  echo json_encode(["success" => false, "message" => "Checkout failed."]);
}

$stmt->close();
$conn->close();
?>
