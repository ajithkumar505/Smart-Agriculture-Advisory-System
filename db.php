<?php
// api/db.php
// Database Configuration (Default XAMPP settings)
$servername = "localhost";
$username = "root";     
$password = "";         
$dbname = "smart_agri"; // Name of the Database to be created

// Create connection
$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    // Return connection error as JSON to avoid breaking frontend
    die(json_encode([
        "status" => "error", 
        "message" => "Connection failed: " . $conn->connect_error
    ]));
}

// Ensure Tamil characters are fetched correctly
$conn->set_charset("utf8mb4");
?>
