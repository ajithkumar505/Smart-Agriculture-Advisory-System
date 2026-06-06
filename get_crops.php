<?php
// api/get_crops.php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

include_once 'db.php';

// Fetch crops from database
$sql = "SELECT crop_id, crop_name_en, crop_name_ta FROM crops ORDER BY crop_name_ta ASC";
$result = $conn->query($sql);

$crops = array();

if ($result) {
    if ($result->num_rows > 0) {
        while($row = $result->fetch_assoc()) {
            $crops[] = $row;
        }
        echo json_encode(["status" => "success", "data" => $crops]);
    } else {
        echo json_encode(["status" => "error", "message" => "No crops found."]);
    }
} else {
    echo json_encode(["status" => "error", "message" => "Database error or missing table."]);
}

$conn->close();
?>
