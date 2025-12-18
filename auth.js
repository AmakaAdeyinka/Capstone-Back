function login() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    fetch("login.php", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email: email,
            password: password
        })
    })
    .then(res => res.json())
    .then(data => {
        if (data.status === "success") {
            // Save user session
            localStorage.setItem("user_id", data.user_id);
            alert("Login successful");
            window.location.href = "cart.html";
        } else {
            alert("Invalid login");
        }
    });
}

function register() {
    fetch("register.php", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email: document.getElementById("reg_email").value,
            password: document.getElementById("reg_password").value
        })
    })
    .then(res => res.json())
    .then(() => {
        alert("Registration successful");
        window.location.href = "login.html";
    });
}

function logout() {
    localStorage.removeItem("user_id");
    window.location.href = "login.html";
}

