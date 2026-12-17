const emailForm = document.getElementById("emailForm");
const emailInput = document.getElementById("emailInput");

const emailResultSection = document.getElementById("emailResultSection");
const emailRiskLevel = document.getElementById("emailRiskLevel");
const emailRiskScore = document.getElementById("emailRiskScore");
const emailScoreBar = document.getElementById("emailScoreBar");

const emailIndicatorList = document.getElementById("emailIndicatorList");


// Phishing indicators and scoring rules

const phishingRules = [

    {
        name: "Urgent Language",
        keywords: [
            "immediately",
            "urgent",
            "act now",
            "within 24 hours",
            "account suspended"
        ],
        points: 20,
        description:
            "The email contains urgency or pressure-based language."
    },

    {
        name: "Credential Request",
        keywords: [
            "password",
            "login credentials",
            "verify your account",
            "confirm your identity",
            "enter your pin"
        ],
        points: 25,
        description:
            "The email may be requesting sensitive authentication information."
    },

    {
        name: "Financial Threat",
        keywords: [
            "bank account blocked",
            "payment failed",
            "unauthorized transaction",
            "account will be closed"
        ],
        points: 20,
        description:
            "The email contains financial threats or account-related warnings."
    },

    {
        name: "Suspicious Reward",
        keywords: [
            "you have won",
            "claim your prize",
            "free gift",
            "lottery winner",
            "claim reward"
        ],
        points: 20,
        description:
            "The email contains unexpected reward or prize-related language."
    },

    {
        name: "Sensitive Information Request",
        keywords: [
            "credit card number",
            "social security number",
            "otp",
            "one time password"
        ],
        points: 25,
        description:
            "The email may request sensitive personal or financial information."
    }

];


// Analyze Email

emailForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const content = emailInput.value.trim().toLowerCase();

    if (content.length < 20) {

        alert("Please enter a longer email message for analysis.");

        return;
    }

    analyzeEmail(content);

});


// Main Analysis Function

function analyzeEmail(content) {

    let score = 0;

    const indicators = [];

    phishingRules.forEach(rule => {

        const matchedKeywords = rule.keywords.filter(
            keyword => content.includes(keyword)
        );

        if (matchedKeywords.length > 0) {

            score += rule.points;

            indicators.push({
                name: rule.name,
                description: rule.description,
                matched: matchedKeywords,
                points: rule.points
            });

        }

    });


    // Detect suspicious links

    const links = content.match(/https?:\/\/[^\s<>"']+/gi) || [];

    const suspiciousLinks = links.filter(link => {

        try {

            const url = new URL(link);

            const hostname = url.hostname.toLowerCase();

            return (
                hostname.includes("login") ||
                hostname.includes("verify") ||
                hostname.includes("secure") ||
                hostname.includes("account")
            );

        } catch {

            return false;

        }

    });


    if (suspiciousLinks.length > 0) {

        score += 25;

        indicators.push({
            name: "Suspicious Links",
            description:
                "One or more links contain suspicious hostname patterns.",
            matched: suspiciousLinks,
            points: 25
        });

    }


    score = Math.min(score, 100);


    let classification;

    if (score >= 50) {

        classification = "High Risk";

    } else if (score >= 25) {

        classification = "Medium Risk";

    } else {

        classification = "Low Risk";

    }


    displayEmailResults(score, classification, indicators);

}


// Display Results

function displayEmailResults(score, classification, indicators) {

    emailResultSection.classList.remove("hidden");

    emailRiskLevel.textContent = classification;

    emailRiskScore.textContent = `Risk Score: ${score}/100`;

    emailScoreBar.style.width = `${score}%`;


    if (score >= 50) {

        emailScoreBar.style.background = "#ef4444";
        emailRiskLevel.style.color = "#ef4444";

    } else if (score >= 25) {

        emailScoreBar.style.background = "#f59e0b";
        emailRiskLevel.style.color = "#f59e0b";

    } else {

        emailScoreBar.style.background = "#4ade80";
        emailRiskLevel.style.color = "#4ade80";

    }


    emailIndicatorList.innerHTML = "";


    if (indicators.length === 0) {

        emailIndicatorList.innerHTML = `
            <div class="indicator safe">
                <strong>No configured phishing indicators detected</strong>

                <p>
                    The email did not trigger the current analysis rules.
                    This does not guarantee that the email is legitimate.
                </p>
            </div>
        `;

        return;

    }


    indicators.forEach(indicator => {

        const card = document.createElement("div");

        card.className = "indicator warning";

        const title = document.createElement("strong");

        title.textContent = indicator.name;

        const description = document.createElement("p");

        description.textContent = indicator.description;

        const matched = document.createElement("p");

        matched.textContent =
            `Matched patterns: ${indicator.matched.join(", ")}`;

        const points = document.createElement("p");

        points.textContent =
            `Risk contribution: ${indicator.points}`;

        card.append(title, description, matched, points);

        emailIndicatorList.appendChild(card);

    });

}