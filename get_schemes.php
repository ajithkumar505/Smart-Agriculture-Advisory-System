<?php
// api/get_schemes.php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

// Include DB config
include_once 'db.php';

// Prepare SQL Query
$sql = "SELECT scheme_name_en, scheme_name_ta, description, application_link FROM schemes ORDER BY added_at DESC";
$result = $conn->query($sql);

$schemes = array();

if ($result) {
    // Fetch all schemes
    while($row = $result->fetch_assoc()) {
        $schemes[] = $row;
    }
    echo json_encode(["status" => "success", "data" => $schemes]);
} else {
    // Table might not exist yet
    echo json_encode(["status" => "error", "message" => "Could not retrieve schemes. Table might be empty or missing."]);
}

$conn->close();
?>
