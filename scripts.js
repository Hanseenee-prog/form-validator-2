const fullName = document.querySelector('.full-name');
const email = document.querySelector('#email');
const checkbox = document.querySelector('#terms');
const form = document.getElementById('newsletterForm');

const emailRegex = /^[a-zA-Z0-9_]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;

function showError(input, message) {
    let formControl;
    let smallElement;

    if (input.type === 'checkbox') {
        formControl = input.closest('.form-control');
        smallElement = formControl.querySelector('small');
    } else {
        formControl = input.parentElement;
        smallElement = formControl.querySelector('small');
    }

    formControl.className = 'form-control error';
    if (smallElement) {
        smallElement.innerText = message;
    }
}

function showSuccess(input) {
    let formControl;
    let smallElement;

    if (input.type === 'checkbox') {
        formControl = input.closest('.form-control');
        smallElement = formControl.querySelector('small');
    } else {
        formControl = input.parentElement;
        smallElement = formControl.querySelector('small');
    }

    formControl.className = 'form-control success'; 
    if (smallElement) {
        smallElement.innerText = ''; 
    }
}

function checkFullName() {
    const trimmedName = fullName.value.trim();
    const nameParts = trimmedName.split(" ");
    const filteredParts = nameParts.filter(part => part !== '');

    if (filteredParts.length >= 2) {
        showSuccess(fullName);
        return true;
    } else if (filteredParts.length === 1) {
        showError(fullName, "Please input your second name.");
        return false;
    } else {
        showError(fullName, "Your full name is required.");
        return false;
    }
}

function checkEmail() {
    if (email.value.match(emailRegex)) {
        showSuccess(email);
        return true;
    } else {
        showError(email, "Invalid Email");
        return false;
    }
}

function validateCheckBox() {
    if (!checkbox.checked) {
        showError(checkbox, "You must agree to the terms and conditions.");
        return false;
    } else {
        showSuccess(checkbox);
        return true;
    }
}

form.addEventListener("submit", function(e) {
    const isFullNameValid = checkFullName();
    const isEmailValid = checkEmail();
    const isCheckboxValid = validateCheckBox();

    const isFormValid = isFullNameValid && isEmailValid && isCheckboxValid;

    if (!isFormValid) {
        e.preventDefault();
    }
 });
