<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Order Confirmed - PharmaVerse</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="confirmation-page">
        <!-- Success Header -->
        <header class="success-header">
            <div class="container">
                <div class="success-icon">
                    <svg class="checkmark" viewBox="0 0 52 52">
                        <circle class="checkmark-circle" cx="26" cy="26" r="25" fill="none"/>
                        <path class="checkmark-check" fill="none" d="m14.1 27.2 7.1 7.2 16.7-16.8"/>
                    </svg>
                </div>
                <h1 class="success-title">Order Confirmed!</h1>
                <p class="success-subtitle">Your notes are being prepared for delivery</p>
            </div>
        </header>

        <!-- Delivery Information -->
        <main class="main-content">
            <div class="container">
                <section class="delivery-info card">
                    <div class="card__header">
                        <h2>📧 Email Delivery Details</h2>
                    </div>
                    <div class="card__body">
                        <div class="delivery-details">
                            <div class="delivery-method">
                                <h3>Digital Notes Delivery</h3>
                                <p>Your study notes will be delivered to your registered email address.</p>
                                <div class="delivery-timing">
                                    <h4>Expected Delivery Time</h4>
                                    <p class="timing-highlight">Within 2 minutes</p>
                                    <p class="note">Please check your spam/junk folder if you don't receive the email in your inbox.</p>
                                </div>
                            </div>

                            <!-- Delivery Process Steps -->
                            <div class="delivery-process">
                                <h4>What happens next?</h4>
                                <div class="process-steps">
                                    <div class="step">
                                        <div class="step-icon">1</div>
                                        <div class="step-content">
                                            <h5>Processing</h5>
                                            <p>Your order is being processed</p>
                                        </div>
                                    </div>
                                    <div class="step">
                                        <div class="step-icon">2</div>
                                        <div class="step-content">
                                            <h5>Email Preparation</h5>
                                            <p>Notes are being attached to your email</p>
                                        </div>
                                    </div>
                                    <div class="step">
                                        <div class="step-icon">3</div>
                                        <div class="step-content">
                                            <h5>Delivery</h5>
                                            <p>Email sent to your registered address</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- Email Instructions -->
                            <div class="email-instructions">
                                <h4>📝 Download Instructions</h4>
                                <ul>
                                    <li>Open the email from PharmaVerse</li>
                                    <li>Click on the download link or attachment</li>
                                    <li>Save the PDF to your device</li>
                                    <li>Start studying immediately!</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- Action Buttons -->
                <section class="action-buttons">
                    <a href="https://sassy-thursday-f37.notion.site/EXPLORE-COURSES-24c6c8a49f0080fd8cc2c06b78ef3e35?source=copy_link" 
                       target="_blank" 
                       rel="noopener noreferrer" 
                       class="btn btn--primary">
                        🎓 Browse More Notes
                    </a>
                    <button id="contact-support-btn" class="btn btn--outline">
                        💬 Contact Support
                    </button>
                </section>

                <!-- Testimonials Removed as Requested under Digital Notes Delivery -->

            </div>
        </main>

        <!-- Support Modal -->
        <div id="support-modal" class="modal" style="display: none;">
            <div class="modal-overlay">
                <div class="modal-content">
                    <div class="modal-header">
                        <h3>Contact Support</h3>
                        <button id="modal-close-btn" class="modal-close">&times;</button>
                    </div>
                    <div class="modal-body">
                        <div class="contact-options">
                            <div class="contact-option">
                                <h4>📧 Email Support</h4>
                                <p>Send us your questions via email</p>
                                <a href="mailto:pharmaverse003@gmail.com" class="btn btn--secondary">
                                    pharmaverse003@gmail.com
                                </a>
                            </div>
                            <div class="contact-option">
                                <h4>💬 WhatsApp Support</h4>
                                <p>Get instant help via WhatsApp</p>
                                <a href="https://wa.me/917013316551" target="_blank" class="btn btn--secondary">
                                    +91 7013316551
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Footer -->
        <footer class="footer">
            <div class="container">
                <p>&copy; 2025 PharmaVerse. All rights reserved.</p>
                <p>Empowering pharmaceutical education through quality study materials.</p>
            </div>
        </footer>
    </div>

    <script src="app.js"></script>
</body>
</html>