const passwordForm = document.getElementById("passwordForm");

const passwordInput = document.getElementById("passwordInput");

const togglePassword = document.getElementById("togglePassword");

const passwordResult = document.getElementById("passwordResult");

const strengthLevel = document.getElementById("strengthLevel");

const strengthScore = document.getElementById("strengthScore");

const strengthBar = document.getElementById("strengthBar");

const characteristics =
    document.getElementById("passwordCharacteristics");

const recommendations =
    document.getElementById("passwordRecommendations");

const entropyValue = document.getElementById("entropyValue");


// Common passwords
const commonPasswords = new Set([
    "password",
    "password123",
    "123456",
    "12345678",
    "123456789",
    "qwerty",
    "qwerty123",
    "admin",
    "admin123",
    "letmein",
    "welcome",
    "iloveyou",
    "abc123"
]);


// Show / Hide Password

togglePassword.addEventListener("click", function () {

    if (passwordInput.type === "password") {

        passwordInput.type = "text";

        togglePassword.textContent = "Hide";

    } else {

        passwordInput.type = "password";

        togglePassword.textContent = "Show";

    }

});


// Form Submission

passwordForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const password = passwordInput.value;

    if (password.length === 0) {

        alert("Please enter a password.");

        return;

    }

    analyzePassword(password);

});


// Main Password Analysis

function analyzePassword(password) {

    let score = 0;

    const checks = {

        length: password.length >= 12,

        uppercase: /[A-Z]/.test(password),

        lowercase: /[a-z]/.test(password),

        number: /[0-9]/.test(password),

        special: /[^A-Za-z0-9]/.test(password)

    };


    // Length scoring

    if (password.length >= 8) score += 10;

    if (password.length >= 12) score += 15;

    if (password.length >= 16) score += 10;


    // Character diversity scoring

    if (/[A-Z]/.test(password)) score += 15;

    if (/[a-z]/.test(password)) score += 15;

    if (/[0-9]/.test(password)) score += 15;

    if (/[^A-Za-z0-9]/.test(password)) score += 20;


    // Common password check

    const isCommon = commonPasswords.has(
        password.toLowerCase()
    );


    if (isCommon) {

        score = 0;

    }


    // Penalties

    if (/(.)\1{2,}/.test(password)) {

        score -= 15;

    }

    if (/^(?:0123|1234|2345|3456|4567|5678|6789|9876|8765)/.test(password)) {

        score -= 15;

    }


    score = Math.max(0, Math.min(score, 100));


    // Strength classification

    let classification;

    if (isCommon) {

        classification = "Very Weak";

    } else if (score >= 75) {

        classification = "Strong";

    } else if (score >= 50) {

        classification = "Moderate";

    } else if (score >= 25) {

        classification = "Weak";

    } else {

        classification = "Very Weak";

    }


    // Calculate approximate entropy

    let poolSize = 0;

    if (/[a-z]/.test(password)) poolSize += 26;

    if (/[A-Z]/.test(password)) poolSize += 26;

    if (/[0-9]/.test(password)) poolSize += 10;

    if (/[^A-Za-z0-9]/.test(password)) poolSize += 33;


    const entropy = poolSize > 0
        ? password.length * Math.log2(poolSize)
        : 0;


    // Recommendations

    const suggestions = [];

    if (password.length < 12) {

        suggestions.push(
            "Use at least 12 characters."
        );

    }

    if (!checks.uppercase) {

        suggestions.push(
            "Include uppercase letters."
        );

    }

    if (!checks.lowercase) {

        suggestions.push(
            "Include lowercase letters."
        );

    }

    if (!checks.number) {

        suggestions.push(
            "Include numbers."
        );

    }

    if (!checks.special) {

        suggestions.push(
            "Include special characters."
        );

    }

    if (isCommon) {

        suggestions.push(
            "Avoid commonly used passwords."
        );

    }

    if (/(.)\1{2,}/.test(password)) {

        suggestions.push(
            "Avoid repeating the same character multiple times."
        );

    }

    if (suggestions.length === 0) {

        suggestions.push(
            "Good character diversity. Prefer a unique, randomly generated password."
        );

    }


    displayPasswordResults(
        score,
        classification,
        checks,
        suggestions,
        entropy,
        isCommon
    );

}


// Display Results

function displayPasswordResults(
    score,
    classification,
    checks,
    suggestions,
    entropy,
    isCommon
) {

    passwordResult.classList.remove("hidden");

    strengthLevel.textContent = classification;

    strengthScore.textContent =
        `Strength Score: ${score}/100`;

    strengthBar.style.width = `${score}%`;


    // Strength colors

    if (score >= 75) {

        strengthBar.style.background = "#4ade80";

        strengthLevel.style.color = "#4ade80";

    } else if (score >= 50) {

        strengthBar.style.background = "#f59e0b";

        strengthLevel.style.color = "#f59e0b";

    } else {

        strengthBar.style.background = "#ef4444";

        strengthLevel.style.color = "#ef4444";

    }


    // Characteristic display

    characteristics.innerHTML = "";

    const labels = {

        length: "At least 12 characters",

        uppercase: "Uppercase letters",

        lowercase: "Lowercase letters",

        number: "Numbers",

        special: "Special characters"

    };


    Object.keys(checks).forEach(key => {

        const row = document.createElement("div");

        row.className = "characteristic";

        const label = document.createElement("span");

        label.textContent = labels[key];

        const status = document.createElement("span");

        status.textContent = checks[key] ? "✓ Present" : "✗ Missing";

        status.style.color = checks[key] ? "#4ade80" : "#ef4444";

        row.append(label, status);

        characteristics.appendChild(row);

    });


    // Common password warning

    if (isCommon) {

        const warning = document.createElement("div");

        warning.className = "recommendation";

        warning.textContent =
            "Warning: This password is in the application's common-password list.";

        recommendations.appendChild(warning);

    } else {

        recommendations.innerHTML = "";

    }


    // Recommendations

    suggestions.forEach(suggestion => {

        const item = document.createElement("div");

        item.className = "recommendation";

        item.textContent = "⚠ " + suggestion;

        recommendations.appendChild(item);

    });


    // Entropy

    entropyValue.textContent =
        `${entropy.toFixed(2)} bits (theoretical estimate)`;

}