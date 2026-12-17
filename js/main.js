// Load CyberShield Dashboard Statistics

function loadDashboard() {

    const history = JSON.parse(
        localStorage.getItem("cyberShieldHistory") || "[]"
    );

    const totalScans = history.length;

    const threatsDetected = history.filter(
        scan => scan.classification === "High Risk" ||
                scan.classification === "Medium Risk"
    ).length;

    const safeURLs = history.filter(
        scan => scan.classification === "Low Risk"
    ).length;


    // Update statistics
    document.getElementById("urlsAnalyzed").textContent = totalScans;

    document.getElementById("threatsDetected").textContent =
        threatsDetected;

    document.getElementById("safeUrls").textContent = safeURLs;


    // Display recent scans
    const recentScans = document.getElementById("recentScans");

    recentScans.innerHTML = "";

    if (history.length === 0) {

        recentScans.innerHTML = `
            <p class="empty-state">
                No analysis history yet.
                Start by analyzing a URL.
            </p>
        `;

        return;
    }


    // Display latest five scans
    history.slice(0, 5).forEach(scan => {

        const card = document.createElement("div");

        card.className = "scan-item";

        const hostname = document.createElement("strong");
        hostname.textContent = scan.hostname;

        const status = document.createElement("span");
        status.textContent =
            `${scan.classification} | Score: ${scan.score}/100`;

        const date = document.createElement("p");
        date.textContent = scan.date;

        card.append(hostname, status, date);

        recentScans.appendChild(card);

    });

}


// Clear scan history
function clearScanHistory() {

    const confirmation = confirm(
        "Are you sure you want to clear all scan history?"
    );

    if (!confirmation) {
        return;
    }

    localStorage.removeItem("cyberShieldHistory");

    loadDashboard();

}


// Initialize dashboard
loadDashboard();