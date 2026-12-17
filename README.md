# 🛡️ CyberShield
### Cloud-Powered Cybersecurity Awareness & URL Threat Analyzer

CyberShield is a web-based cybersecurity project designed to help users identify potential phishing threats, analyze suspicious URLs, evaluate password strength, and improve their cybersecurity awareness.

The project combines frontend development with cybersecurity concepts, with a planned AWS serverless architecture for cloud-based URL threat analysis.

## 🚀 Features

### 1. URL Threat Analyzer
- Analyzes URLs for potentially suspicious patterns.
- Identifies indicators such as HTTP usage, suspicious keywords, URL shorteners, and IP-based hostnames.
- Calculates a risk score.
- Classifies URLs into Low, Medium, and High risk categories.

### 2. Email Phishing Analyzer
- Analyzes email content for potential phishing indicators.
- Identifies suspicious language, urgency, financial threats, and credential requests.
- Highlights potentially suspicious links.
- Displays a risk assessment.

### 3. Password Strength Checker
- Evaluates password strength based on multiple characteristics.
- Checks password length and character combinations.
- Provides strength feedback and improvement suggestions.
- Performs analysis locally in the browser.

### 4. Dashboard
- Provides an overview of cybersecurity analysis.
- Displays URL scanning statistics.
- Maintains recent URL scan history using browser local storage.

## 🛠️ Technologies Used

**Frontend:**
- HTML5
- CSS3
- JavaScript

**Cloud Technologies (Planned):**
- Amazon S3
- Amazon CloudFront
- AWS Lambda
- Amazon API Gateway

## 📁 Project Structure

```text
CyberShield/
│
├── index.html
├── README.md
│
├── pages/
│   ├── url-analyzer.html
│   ├── email-analyzer.html
│   └── password-checker.html
│
├── css/
│   ├── style.css
│   ├── responsive.css
│   └── analyzer.css
│
├── js/
│   ├── main.js
│   ├── url-analyzer.js
│   ├── email-analyzer.js
│   └── password-checker.js
│
└── assets/
    ├── images/
    └── icons/
```

## 💻 Run Locally

1. Clone the repository:

   ```bash
   git clone https://github.com/ahadalam9093/CyberShield.git
   ```

2. Navigate to the project directory:

   ```bash
   cd CyberShield
   ```

3. Open the project in Visual Studio Code.

4. Run `index.html` using the Live Server extension.

5. Explore the available cybersecurity tools through the dashboard.

## 🔐 Security & Limitations

- URL and email analysis currently use rule-based heuristic techniques.
- Analysis results are potential risk indicators, not confirmed malware or phishing verdicts.
- The project does not currently perform external URL reputation or blacklist checks.
- Password analysis is performed locally in the browser.
- Passwords are not stored in scan history or intentionally transmitted to a server.

## ☁️ Planned AWS Architecture

The project is planned to use AWS services to introduce cloud hosting and serverless URL analysis.

| AWS Service | Planned Purpose |
|---|---|
| Amazon S3 | Static frontend storage |
| Amazon CloudFront | Content delivery over HTTPS |
| AWS Lambda | Serverless URL analysis |
| Amazon API Gateway | API endpoint connecting frontend and Lambda |

## 🎯 Project Objectives

- Develop practical cybersecurity awareness tools.
- Understand phishing and suspicious URL indicators.
- Apply frontend development concepts.
- Learn AWS cloud hosting and serverless architecture.
- Build practical experience with cloud-based cybersecurity applications.

## 👨‍💻 Author

**Ahad Alam**

B.Tech – Electronics & Communication Engineering

Areas of Interest: Cybersecurity and Frontend Development

- GitHub: https://github.com/ahadalam9093
- LinkedIn: https://www.linkedin.com/in/ahad-alam-7797973b2/

---

⭐ If you find this project interesting, consider giving the repository a star.