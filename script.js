function register() {
    let name = document.getElementById("name").value;
    let city = document.getElementById("city").value;

    if (name === "" || city === "") {
        alert("Please enter Name and City");
    } else {
        localStorage.setItem("user", name + " (" + city + ")");
        alert("Registered Successfully!");
        window.location.href = "dashboard.html";
    }
}

function buyPolicy() {
    alert("Policy Activated (₹49/week)");
}

function activatePolicy() {
    document.getElementById("policy").innerText = "Active (₹49/week)";
}

function simulateRain() {
    document.getElementById("status").innerText =
        "Heavy rain detected 🌧️ → Claim triggered → ₹500 payout!";
}

window.onload = function () {
    let user = localStorage.getItem("user");
    if (user && document.getElementById("user")) {
        document.getElementById("user").innerText = user;
    }
};