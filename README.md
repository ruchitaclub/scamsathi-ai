# 🛡️ ScamSathi AI
### AI-Powered Digital Scam Detection & Awareness Platform

**Built for a safer digital India 🇮🇳**

ScamSathi AI is an AI-powered digital safety assistant designed to help people identify suspicious messages, understand common online scam techniques, and make safer decisions before responding to potentially fraudulent communication.

It analyzes user-submitted messages and provides a structured risk assessment, suspicious indicators, explanations, and practical safety recommendations.

---

## 🚨 The Problem

Digital scams are becoming increasingly sophisticated. People receive suspicious messages through SMS, email, messaging applications, and other online platforms.

Common threats include:
- Phishing and fake links
- UPI and payment fraud
- Fake KYC update messages
- Bank impersonation
- Lottery and reward scams
- Identity impersonation

Many users struggle to recognize warning signs before sharing sensitive information or making payments.

## 💡 Our Solution

ScamSathi AI provides an accessible interface where users can submit suspicious messages and receive an AI-generated safety analysis.

Instead of simply labeling a message as safe or unsafe, the platform explains potential warning signs and suggests practical steps users can take to protect themselves.

## ✨ Key Features

- **AI Scam Scanner:** Analyze suspicious messages using Firebase AI Logic.
- **Risk Assessment:** Classifies potential threats into LOW, MEDIUM, HIGH, or CRITICAL risk levels.
- **Suspicious Indicator Detection:** Highlights urgency, suspicious requests, impersonation patterns, and other warning signs.
- **Simple Explanations:** Makes potentially complex scam indicators easier to understand.
- **Safety Recommendations:** Provides actionable digital safety guidance.
- **Scan History:** Keeps a local history of previous analyses.
- **Dashboard:** Displays scan statistics and recent activity.
- **Threat Intelligence:** Provides educational information about common digital fraud categories.

## 🤖 AI Technology

ScamSathi AI integrates **Firebase AI Logic** to access generative AI capabilities.

The application configures:

- Firebase AI Logic SDK
- Google AI backend
- `InferenceMode.PREFER_ON_DEVICE`
- On-device model initialization where supported

The application logs the inference source when the SDK reports it. During development, on-device inference was observed successfully.

The AI analyzes submitted text and generates a structured report covering risk level, scam category, suspicious indicators, explanation, and recommended safety actions.

## 🔥 Firebase Integration

The project uses:

- **Firebase AI Logic:** AI-powered message analysis.
- **Firebase App Check:** Application verification using reCAPTCHA v3.
- **Environment Variables:** Keeps Firebase configuration outside the committed source code.

App Check debug tokens are intended only for local development. Production deployments should use an appropriate production App Check configuration.

## 🧰 Technology Stack

| Technology | Purpose |
|---|---|
| React | User interface |
| Vite | Development and build tooling |
| JavaScript | Application logic |
| CSS | Styling and responsive layout |
| Firebase AI Logic | AI-powered analysis |
| Firebase App Check | Application verification |
| Lucide React | Interface icons |
| LocalStorage | Local scan history |

## 🖥️ Getting Started

### Prerequisites

- Node.js
- npm
- Git
- Firebase project with Firebase AI Logic configured
- A supported browser and environment for on-device inference

### 1. Clone the repository

```bash
git clone https://github.com/ruchitaclub/scamsathi-ai.git
```

### 2. Open the project

```bash
cd scamsathi-ai
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a file named `.env.local` in the project root.

Copy the placeholder structure from `.env.example` and provide your own Firebase project configuration:

```env
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_RECAPTCHA_SITE_KEY=your_recaptcha_site_key
```

Configure Firebase AI Logic and App Check in your Firebase project. Register the appropriate site key and configure the allowed domains.

**Important:** Never commit `.env.local`, private credentials, or App Check debug tokens.

### 5. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

### 6. Create a production build

```bash
npm run build
```

### 7. Run lint checks

```bash
npm run lint
```

## 📂 Project Structure

```text
scamsathi-ai/
│
├── public/
│
├── src/
│   ├── assets/
│   ├── services/
│   ├── App.jsx
│   ├── App.css
│   ├── aiService.js
│   ├── firebase.js
│   ├── index.css
│   └── main.jsx
│
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## 🇮🇳 Digital Safety Resources

If you suspect financial cyber fraud in India:

- **Cybercrime Helpline:** 1930
- **National Cyber Crime Reporting Portal:** https://cybercrime.gov.in/

Never share your OTP, UPI PIN, password, or banking credentials with anyone.

## 🔮 Future Scope

- Firestore integration for secure cloud-based scan history.
- Firebase Authentication for user accounts.
- Remote Config for configurable application settings.
- Improved multilingual scam analysis for Indian languages.
- URL reputation checks using trusted threat intelligence services.
- More comprehensive scam detection and reporting workflows.
- Accessibility improvements for users with limited digital literacy.

## ⚠️ Important Disclaimer

ScamSathi AI provides AI-generated guidance for digital safety awareness. Its results are not definitive proof that a message, sender, phone number, or website is fraudulent or legitimate.

Text-only analysis cannot independently verify a sender's identity or a website's reputation. Always verify suspicious requests through official channels.

## 👩‍💻 Developer

**Developed by:** Harshali Maroti Dhakate

**GitHub:** https://github.com/ruchitaclub

**Project Repository:** https://github.com/ruchitaclub/scamsathi-ai

---

### Built for a safer digital India 🇮🇳

*Think before you click. Verify before you trust.*
