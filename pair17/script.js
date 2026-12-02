let form = document.querySelector('#register-form');
let userName = document.querySelector('#username');
let email = document.querySelector('#email');
let password = document.querySelector('#password');
let confirmPassword = document.querySelector('#confirm-password');
let terms = document.querySelector('#terms');
let result = document.querySelector('#results');

function showError(input, errorId, message) {
    input.classList.remove('valid');
    input.classList.add('invalid');
    input.setAttribute('aria-invalid', 'true');
    document.querySelector(errorId).textContent = message;
    return false;
}

function showSuccess(input, errorId) {
    input.classList.remove('invalid');
    input.classList.add('valid');
    input.setAttribute('aria-invalid', 'false');
    document.querySelector(errorId).textContent = '';
    return true;
}

function validateName() {
    if (userName.value.trim().length < 2) {
        return showError(userName, '#username-error', 'Введіть мінімум 2 символи');
    }
    return showSuccess(userName, '#username-error');
}

function validateEmail() {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value.trim())) {
        return showError(email, '#email-error', 'Введіть коректну пошту');
    }
    return showSuccess(email, '#email-error');
}

function validatePassword() {
    if (password.value.trim() === '' || password.value.length < 8) {
        return showError(password, '#password-error', 'Пароль мінімум 8 символів');
    }
    return showSuccess(password, '#password-error');
}

function validateConfirmPassword() {
    if (confirmPassword.value.trim() === '' || confirmPassword.value !== password.value) {
        return showError(confirmPassword, '#confirm-error', 'Паролі не співпадають');
    }
    return showSuccess(confirmPassword, '#confirm-error');
}

function validateTerms() {
    if (!terms.checked) {
        return showError(terms, '#terms-error', 'Потрібно погодитися з умовами');
    }
    return showSuccess(terms, '#terms-error');
}

form.addEventListener('submit', function(event) {
    event.preventDefault();
    result.textContent = '';

    let nameOk = validateName();
    let emailOk = validateEmail();
    let passwordOk = validatePassword();
    let confirmPasswordOk = validateConfirmPassword();
    let termsOk = validateTerms();

    if (nameOk && emailOk && passwordOk && confirmPasswordOk && termsOk) {
        result.textContent = `Вітаємо, ${userName.value.trim()}! Форму успішно заповнено!`;
    } else {
        form.querySelector('.invalid')?.focus();
    }
});

userName.addEventListener('input', function() {
    result.textContent = '';
    validateName();
});

email.addEventListener('input', function() {
    result.textContent = '';
    validateEmail();
});

password.addEventListener('input', function() {
    result.textContent = '';
    validatePassword();
    if (confirmPassword.value !== '') {
        validateConfirmPassword();
    }
});

confirmPassword.addEventListener('input', function() {
    result.textContent = '';
    validateConfirmPassword();
});

terms.addEventListener('change', function() {
    result.textContent = '';
    validateTerms();
});

let togglePassword = document.querySelector('#toggle-password');
togglePassword.addEventListener('click', function() {
    if (password.type === 'password') {
        password.type = 'text';
        togglePassword.textContent = 'Сховати';
    } else {
        password.type = 'password';
        togglePassword.textContent = 'Показати';
    }
});