function signUp() {
    let password = document.getElementById("signupPassword").value;
    let confirmPassword = document.getElementById("confirmPassword").value;
    let signupMessage = document.getElementById("signupMessage");

    if (password !== confirmPassword) {
        signupMessage.style.color = "red";
        signupMessage.innerText = "Passwords do not match!";
    } else {
        signupMessage.style.color = "green";
        signupMessage.innerText = "Signup successful!";
    }
}

function login() {
    let loginMessage = document.getElementById("loginMessage");

    loginMessage.style.color = "green";
    loginMessage.innerText = "Logged in successfully!";

    setTimeout(() => {
        window.location.href = "recipes.html"; 
    }, 2000);
}