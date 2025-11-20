// Function for Question 1 button
function alertbutton() {
    alert("This is a message displayed after clicking the button.");
}

// Function for Question 3 form submission
function handleFormSubmit(event) {
    event.preventDefault();
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value
    };
    document.getElementById('formOutput').innerHTML = `Name: ${formData.name} <br> Email: ${formData.email}`;
    document.getElementById('formResult').style.display = 'block';
}

function displayMessage() {
    const messageDiv = document.getElementById('message');
    messageDiv.innerHTML = `<p>This is a message displayed after clicking the button.</p>`;
    messageDiv.style.display = 'block';
}


document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('simpleForm');
    if (form) {
        form.addEventListener('submit', handleFormSubmit);
    }
});