<?php
// ================== CONFIG ==================

// Where you want to receive emails
$admin_email = "sanjeevanicalicut@gmail.com"; // CHANGE THIS

// Email subject
$subject = "New Admission Enquiry";

// ================== VALIDATION ==================

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    header("Location: index.html");
    exit;
}

// Sanitize inputs
$name    = htmlspecialchars(trim($_POST['name'] ?? ''));
$email   = filter_var($_POST['email'] ?? '', FILTER_SANITIZE_EMAIL);
$phone   = htmlspecialchars(trim($_POST['phone'] ?? ''));
$course  = htmlspecialchars(trim($_POST['course'] ?? ''));
$message = htmlspecialchars(trim($_POST['message'] ?? ''));

// Required field check
if (empty($name) || empty($email) || empty($phone) || empty($course)) {
    echo "Required fields are missing.";
    exit;
}

// ================== EMAIL BODY ==================

$body = "
New Admission Enquiry Received

Full Name  : $name
Email      : $email
Phone      : $phone
Course     : $course

Message:
$message
";

// Headers
$headers  = "From: $name <$email>\r\n";
$headers .= "Reply-To: $email\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

// ================== SEND MAIL ==================

if (mail($admin_email, $subject, $body, $headers)) {
    echo "
    <script>
      alert('Thank you! Your enquiry has been submitted successfully.');
      window.location.href = 'thank-you.html'; 
    </script>
    ";
} else {
    echo "
    <script>
      alert('Sorry! Something went wrong. Please try again later.');
      window.history.back();
    </script>
    ";
}
?>
