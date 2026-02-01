function register() {
    let user = document.getElementById("regUser").value;
    let pass = document.getElementById("regPass").value;

    if (user === "" || pass === "") {
        alert("Please fill all fields");
        return;
    }

    localStorage.setItem(user, pass);
    alert("Registration successful!");
    window.location.href = "index.html";
}

function login() {
    let user = document.getElementById("loginUser").value;
    let pass = document.getElementById("loginPass").value;

    let storedPass = localStorage.getItem(user);

    if (storedPass === pass) {
        alert("Login successful!");
        window.location.href = "home.html";
    } else {
        alert("Invalid username or password");
    }
}

function logout() {
    window.location.href = "index.html";
}
