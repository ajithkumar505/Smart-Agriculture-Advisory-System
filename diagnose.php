<?php
// api/diagnose.php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

include_once 'db.php';

// Check if crop_id is provided
if (!isset($_GET['crop_id']) || empty($_GET['crop_id'])) {
    echo json_encode(["status" => "error", "message" => "Crop ID is required for diagnosis"]);
    exit();
}

$crop_id = intval($_GET['crop_id']);

// Join diseases and solutions tables to gather complete disease info for the selected crop
$sql = "
    SELECT 
        d.disease_name_en, d.disease_name_ta, d.symptoms, 
        s.solution_desc_en, s.solution_desc_ta, s.recommended_fertilizer 
    FROM diseases d
    LEFT JOIN solutions s ON d.disease_id = s.disease_id
    WHERE d.crop_id = $crop_id
";

$result = $conn->query($sql);
$diagnoses = array();

if ($result) {
    if ($result->num_rows > 0) {
        while($row = $result->fetch_assoc()) {
            $diagnoses[] = $row;
        }
        echo json_encode(["status" => "success", "data" => $diagnoses]);
    } else {
        // Condition: Selected crop exists, but no diseases mapped to it yet
        echo json_encode(["status" => "error", "message" => "இந்த பயிருக்கான நோய் தரவுகள் இன்னும் சேர்க்கப்படவில்லை."]);
    }
} else {
    echo json_encode(["status" => "error", "message" => "Query Failed."]);
}

$conn->close();
?>
