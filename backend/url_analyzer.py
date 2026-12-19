import re
from urllib.parse import urlparse


def analyze_url(url):

    risk_score = 0
    threats = []

    # Check empty URL
    if not url or not url.strip():
        return {
            "error": "URL cannot be empty"
        }

    url = url.strip()

    # Check HTTPS
    if not url.lower().startswith("https://"):
        risk_score += 15
        threats.append("HTTPS is missing")

    # Parse URL
    parsed_url = urlparse(url)
    hostname = parsed_url.hostname

    if not hostname:
        return {
            "error": "Invalid URL format"
        }

    # Check suspicious keywords
    suspicious_keywords = [
        "login",
        "verify",
        "account",
        "update",
        "secure",
        "banking",
        "password",
        "confirm"
    ]

    for keyword in suspicious_keywords:
        if keyword in url.lower():
            risk_score += 10
            threats.append(
                f"Suspicious keyword detected: {keyword}"
            )

    # Check IP address instead of domain
    ip_pattern = r"^\d{1,3}(\.\d{1,3}){3}$"

    if re.match(ip_pattern, hostname):
        risk_score += 25
        threats.append("URL uses an IP address instead of a domain")

    # Check excessive subdomains
    if hostname.count(".") > 3:
        risk_score += 15
        threats.append("Excessive subdomains detected")

    # Check URL length
    if len(url) > 100:
        risk_score += 10
        threats.append("Unusually long URL")

    # Check URL contains @ symbol
    if "@" in url:
        risk_score += 20
        threats.append("Potential URL obfuscation detected")

    # Limit risk score
    risk_score = min(risk_score, 100)

    # Determine risk level
    if risk_score >= 60:
        risk_level = "High Risk"

    elif risk_score >= 30:
        risk_level = "Suspicious"

    else:
        risk_level = "Low Risk"

    return {
        "url": url,
        "risk_score": risk_score,
        "risk_level": risk_level,
        "threats_detected": threats,
        "total_threats": len(threats)
    }