document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    let nameError = document.getElementById("nameError");
    let emailError = document.getElementById("emailError");
    let messageError = document.getElementById("messageError");
    let successMsg = document.getElementById("successMsg");

    // Reset
    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
    successMsg.textContent = "";

    let valid = true;

    // Name validation
    if (name === "") {
        nameError.textContent = "Please enter your name";
        valid = false;
    }

    // Email regex validation
    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        emailError.textContent = "Invalid email format";
        valid = false;
    }

    // Message validation
    if (message.length < 5) {
        messageError.textContent = "Message should be at least 5 characters";
        valid = false;
    }

    if (valid) {
        successMsg.textContent = "Your message has been submitted successfully!";
    }
});
