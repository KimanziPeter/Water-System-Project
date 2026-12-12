function getLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(showPosition, showError);
    } else {
        document.getElementById("latitude").value = "Geolocation is not supported by this browser.";
        document.getElementById("longitude").value = "Geolocation is not supported by this browser.";
    }
}

function showError(error) {
    switch (error.code) {
        case error.PERMISSION_DENIED:
            document.getElementById("latitude").value = "User denied the request for Geolocation.";
            document.getElementById("longitude").value = "User denied the request for Geolocation.";
            break;
        case error.POSITION_UNAVAILABLE:
            document.getElementById("latitude").value = "Location information is unavailable.";
            document.getElementById("longitude").value = "Location information is unavailable.";
            break;
        case error.TIMEOUT:
            document.getElementById("latitude").value = "The request to get user location timed out.";
            document.getElementById("longitude").value = "The request to get user location timed out.";
            break;
        default:
            document.getElementById("latitude").value = "An unknown error occurred.";
            document.getElementById("longitude").value = "An unknown error occurred.";
            break;
    }
}

function showPosition(position) {
    document.getElementById("latitude").value = position.coords.latitude;
    document.getElementById("longitude").value = position.coords.longitude;
}
async function submitData2() {
    const csrfToken = document.querySelector('[name="csrfmiddlewaretoken"]').value;
    const formData = {
        fullname: document.getElementById("fullname").value,
        username: document.getElementById("username").value,
        email: document.getElementById("email").value,
        password: document.getElementById("password").value,
        phone: document.getElementById("phone").value,
        village: document.getElementById("village").value,
        role: document.getElementById("role").value
    };
    const response = await fetch("/api/register/", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "X-CSRFToken": csrfToken
        },
        body: JSON.stringify(formData)
    });
    const result = await response.json();
    if (response.ok) {
        alert("Registration successful!");
        window.location.href = "/login/"; // Expected Url Redirect after successful registration
    } else {
        alert("Registration failed: " + result.error);
    }
}
async function submitData4() {
    const csrfToken = document.querySelector('[name="csrfmiddlewaretoken"]').value;
    const email = document.getElementById("login-email").value;
    const password = document.getElementById("login-password").value;
    const response = await fetch("/api/login/", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "X-CSRFToken": csrfToken
        },
        body: JSON.stringify({ email, password })
    });
    const result = await response.json();
    if (response.ok) {
        alert(result.username + ", Welcome back to the Kilifi Water Point System!");
        window.location.href = "/dashboard/"; // Expected Url Redirect to dashboard page after successful login
    } else {
        alert("Login failed: " + result.error);
    }
}