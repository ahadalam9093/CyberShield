const urlForm = document.getElementById("urlForm");
const urlInput = document.getElementById("urlInput");

const resultSection = document.getElementById("resultSection");
const riskLevel = document.getElementById("riskLevel");
const riskScore = document.getElementById("riskScore");
const scoreBar = document.getElementById("scoreBar");

const indicatorList = document.getElementById("indicatorList");
const urlDetails = document.getElementById("urlDetails");


// Suspicious keywords commonly found in phishing URLs
const suspiciousKeywords = [
    "login",
    "verify",
    "account",
    "update",
    "secure",
    "banking",
    "password",
    "signin",
    "wallet",
    "confirm"
];


// URL shortener domains
const shortenerDomains = [
    "bit.ly",
    "tinyurl.com",
    "t.co",
    "is.gd",
    "cutt.ly",
    "shorturl.at"
];


// Main form event
urlForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const input = urlInput.value.trim();

    let url;

    try {

        // Require an explicit HTTP or HTTPS scheme
        if (!/^https?:\/\//i.test(input)) {
            throw new Error("Enter a URL beginning with http:// or https://");
        }

        url = new URL(input);

        if (!url.hostname || !url.hostname.includes(".")) {
            throw new Error("Enter a valid hostname.");
        }

    } catch (error) {

        alert(error.message || "Please enter a valid URL.");

        return;
    }

    analyzeURL(url);

});


// URL Analysis Engine
function analyzeURL(url) {

    let score = 0;

    const indicators = [];

    const hostname = url.hostname.toLowerCase();
    const fullURL = url.href.toLowerCase();

    function addIndicator(title, description, points, severity) {

        score += points;

        indicators.push({
            title,
            description,
            points,
            severity
        });

    }


    // 1. HTTP protocol check
    if (url.protocol === "http:") {

        addIndicator(
            "Unencrypted HTTP",
            "The URL uses HTTP instead of HTTPS. Its connection lacks HTTPS transport encryption.",
            15,
            "warning"
        );

    }


    // 2. IP address hostname detection
    const ipv4Pattern =
        /^(?:\d{1,3}\.){3}\d{1,3}$/;

    if (ipv4Pattern.test(hostname)) {

        addIndicator(
            "IP Address Hostname",
            "The website uses an IPv4 address instead of a conventional domain name.",
            25,
            "danger"
        );

    }


    // 3. URL shortener detection
    if (shortenerDomains.includes(hostname)) {

        addIndicator(
            "URL Shortener",
            "The shortened URL hides the final destination from the visible link.",
            20,
            "warning"
        );

    }


    // 4. Suspicious keyword detection
    const foundKeywords = suspiciousKeywords.filter(
        keyword => hostname.includes(keyword)
    );

    if (foundKeywords.length > 0) {

        addIndicator(
            "Suspicious Keywords",
            `The hostname contains: ${foundKeywords.join(", ")}`,
            Math.min(foundKeywords.length * 10, 25),
            "warning"
        );

    }


    // 5. Excessive subdomains
    const subdomains = hostname.split(".");

    if (subdomains.length > 4) {

        addIndicator(
            "Excessive Subdomains",
            "The hostname contains an unusually large number of domain labels.",
            15,
            "warning"
        );

    }


    // 6. Excessive URL length
    if (fullURL.length > 100) {

        addIndicator(
            "Unusually Long URL",
            "Long URLs can conceal suspicious paths or misleading parameters.",
            10,
            "warning"
        );

    }


    // 7. Suspicious @ symbol
    if (url.href.includes("@")) {

        addIndicator(
            "URL Contains @ Symbol",
            "The @ symbol can be used to make a URL appear misleading.",
            20,
            "danger"
        );

    }


    // 8. Hyphenated hostname
    if (hostname.split("-").length >= 3) {

        addIndicator(
            "Multiple Hyphens",
            "The hostname contains multiple hyphens, which may be used in deceptive domain names.",
            10,
            "warning"
        );

    }


    // Final score
    score = Math.min(score, 100);


    // Risk classification
    let classification;

    if (score >= 50) {

        classification = "High Risk";

    } else if (score >= 25) {

        classification = "Medium Risk";

    } else {

        classification = "Low Risk";

    }


    // Display analysis results
    displayResults(
        score,
        classification,
        indicators,
        url
    );

}


// Display results on page
function displayResults(score, classification, indicators, url) {

    resultSection.classList.remove("hidden");

    riskLevel.textContent = classification;

    riskScore.textContent = `Risk Score: ${score}/100`;

    scoreBar.style.width = `${score}%`;


    // Color based on risk
    if (score >= 50) {

        scoreBar.style.background = "#ef4444";

        riskLevel.style.color = "#ef4444";

    } else if (score >= 25) {

        scoreBar.style.background = "#f59e0b";

        riskLevel.style.color = "#f59e0b";

    } else {

        scoreBar.style.background = "#4ade80";

        riskLevel.style.color = "#4ade80";

    }


    // Indicator results
    indicatorList.innerHTML = "";

    if (indicators.length === 0) {

        indicatorList.innerHTML = `
            <div class="indicator safe">
                <strong>No configured indicators detected</strong>
                <p>
                    This URL did not trigger the current heuristic rules.
                    It is not guaranteed to be safe.
                </p>
            </div>
        `;

    } else {

        indicators.forEach(indicator => {

            const card = document.createElement("div");

            card.className = `indicator ${indicator.severity}`;

            const title = document.createElement("strong");
            title.textContent = indicator.title;

            const description = document.createElement("p");
            description.textContent = indicator.description;

            const points = document.createElement("p");
            points.textContent = `Risk contribution: ${indicator.points}`;

            card.append(title, description, points);

            indicatorList.appendChild(card);

        });

    }


    // URL information
    urlDetails.innerHTML = "";

    const details = [
        ["Hostname", url.hostname],
        ["Protocol", url.protocol],
        ["Port", url.port || "Default"],
        ["Path", url.pathname],
        ["Query Parameters", url.search ? "Present" : "None"],
        ["URL Length", url.href.length + " characters"]
    ];

    details.forEach(([label, value]) => {

        const row = document.createElement("div");

        row.className = "detail-row";

        const labelElement = document.createElement("span");
        labelElement.textContent = label;

        const valueElement = document.createElement("span");
        valueElement.textContent = value;

        row.append(labelElement, valueElement);

        urlDetails.appendChild(row);

    });

    // Save analysis to browser history
   saveScanHistory({
    url: url.href,
    hostname: url.hostname,
    score: score,
    classification: classification,
    indicators: indicators.length,
    date: new Date().toLocaleString()
     });
     // Save scan history
function saveScanHistory(scan) {

    let history = JSON.parse(
        localStorage.getItem("cyberShieldHistory") || "[]"
    );

    history.unshift(scan);

    // Keep only the latest 50 scans
    history = history.slice(0, 50);

    localStorage.setItem(
        "cyberShieldHistory",
        JSON.stringify(history)
    );
}

    


}