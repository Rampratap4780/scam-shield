# 🛡️ Scam Shield: Real-Time Fraud & Scam Intelligence

> **Defeating Digital Arrests and Phishing Scams at the Point of Contact — Not the Point of Complaint.**

Built for **Economic Times AI Hackathon 2.0 (2026)**
Problem Statement #6 — *AI for Digital Public Safety: Defeating Counterfeiting, Fraud & Digital Arrest Scams*

Scam Shield is an end-to-end, AI-powered public safety platform. It combines a silent background Android service for citizens with a real-time geospatial intelligence dashboard for Law Enforcement Agencies (LEA) — detecting, warning, and mapping digital fraud before it causes harm, not after.

---

## 🚨 Why This Exists

India recorded **1.14 million cybercrime complaints in 2023** — up 60% year-on-year. "Digital arrest" scams alone, where fraudsters impersonate CBI, ED, or Customs officials over video call, defrauded citizens of **₹1,776 crore** in just nine months (Ministry of Home Affairs, 2024).

The failure isn't a lack of data — it's a lack of **intelligence at the point of contact**. Victims are warned only after filing a complaint, when the money is already gone. Scam Shield closes that gap.

---

## 🔗 Live Deployment

| Link | Purpose |
|---|---|
| [scam-shield-rose.vercel.app](https://scam-shield-rose.vercel.app) | Landing page |
| [Dashboard → Overview](https://scam-shield-rose.vercel.app/dashboard) | Law Enforcement geospatial intelligence dashboard |
| [Dashboard → Check Message](https://scam-shield-rose.vercel.app/dashboard) | Citizen Portal — instant message risk checker |
| [Download](https://scam-shield-rose.vercel.app/download) | Android app APK + setup guide |

---

## 🛠️ Core Tech Stack

| Layer | Technology |
|---|---|
| Frontend & API | **Next.js, React, Tailwind CSS, Framer Motion** |
| Backend & Database | **Node.js (Next.js API Routes), MongoDB Atlas** |
| AI Engine | **Google Gemini API** — scam classification, reasoning, link-context analysis |
| Mobile Application | **Kotlin, Jetpack Compose** — native Android background interception |
| Mapping & Analytics | **React-Leaflet + OpenStreetMap, Recharts** |
| Auth | **JWT + bcrypt** |
| Hosting | **Vercel** |

---

## ✨ Features

### 📱 Citizen-Facing

| Feature | What It Does |
|---|---|
| **Automatic SMS Protection** | Android app scans every incoming SMS in the background — no need to open the app |
| **Scam Number Warnings** | Alerts before you answer a call from a number reported 3+ times by other citizens |
| **Instant Push Notifications** | High-risk detections trigger a native alert on your phone immediately |
| **Web Message Checker** | Paste any SMS, WhatsApp message, or call transcript for an instant AI risk verdict — no install required |
| **Link Safety Verification** | Suspicious/shortened URLs are resolved and checked before you ever click them |
| **Plain-Language Explanations** | Every verdict comes with a human-readable reason, not just a risk score |

### 🖥️ Law Enforcement-Facing

| Feature | What It Does |
|---|---|
| **Live Incident Feed** | Every flagged message/call appears on the dashboard in real time |
| **Geospatial Fraud Heatmap** | City-wise map of scam activity built with React-Leaflet |
| **Analytics Charts** | Risk-level distribution, city-wise volume, and daily trend graphs |
| **Risk-Level Filtering** | Filter incidents by High/Medium/Low for prioritized response |
| **Scam Number Registry** | Auto-escalating database of reported fraud numbers with report counts |

---

## 🏗️ Architecture Overview

```
                ┌─────────────────────────┐
                │      Android App        │
                │  (Kotlin, background    │
                │   SMS & Call receivers) │
                └────────────┬────────────┘
                             │ HTTPS POST
                             ▼
    ┌───────────────────────────────────────────┐
    │         Next.js API Layer (Vercel)         │
    │  /api/analyze       /api/check-number      │
    │  /api/incidents     /api/stats             │
    └───────────────┬─────────────────────────────┘
                    │
          ┌─────────┴──────────┐
          ▼                    ▼
  ┌───────────────┐   ┌──────────────────┐
  │  Gemini AI    │   │  MongoDB Atlas   │
  │  Risk scoring,│   │  Incidents,      │
  │  reasoning,   │   │  Scam Numbers,   │
  │  link analysis│   │  Users           │
  └───────────────┘   └─────────┬────────┘
                                │
                                ▼
                ┌────────────────────────────┐
                │    Next.js Web Frontend    │
                │  Landing → Dashboard       │
                │  (Overview + Check Message)│
                │  → App Download Page       │
                └────────────────────────────┘
```

**Data flow in one line:** SMS/call arrives → Android captures it silently → sent to Gemini-powered API → risk analyzed (content + links + number history) → citizen gets an instant notification → the same incident appears live on the law enforcement map.

---

## 📂 Project Structure

### Web (Next.js)

```
scam-shield/
├── src/
│   ├── app/
│   │   ├── page.js                   # Landing / welcome page
│   │   ├── dashboard/page.js         # LEA Dashboard + Check Message tab
│   │   ├── download/page.js          # Android app download page
│   │   └── api/                      # Core backend logic
│   │       ├── analyze/route.js      # AI scam analysis endpoint
│   │       ├── check-number/route.js # Scam number lookup
│   │       ├── incidents/route.js    # Fetch incidents (filterable)
│   │       ├── stats/route.js        # Aggregated analytics data
│   │       └── seed/route.js         # Demo data seeding
│   ├── components/
│   │   ├── IncidentMap.js            # Leaflet geospatial map
│   │   ├── StatsCharts.js            # Recharts analytics
│   │   ├── CheckMessageTab.js        # Citizen message-check UI
│   │   └── SimulateButton.js         # Live demo trigger
│   ├── lib/
│   │   ├── mongodb.js                # DB connection
│   │   ├── gemini.js                 # AI analysis engine
│   │   └── linkChecker.js            # URL resolution + safety check
│   └── models/                       # Mongoose schemas
│       ├── Incident.js
│       └── ScamNumber.js
├── public/
│   └── app-debug.apk                 # Android app binary
└── .env.local                        # Environment secrets (not committed)
```

### Android (Kotlin)

```
ScamShieldApp/
├── app/src/main/
│   ├── java/com/example/scamshieldapp/
│   │   ├── MainActivity.kt           # UI: status ring, enable protection
│   │   ├── SmsReceiver.kt            # Background SMS listener + API call
│   │   └── CallReceiver.kt           # Background call listener + number check
│   ├── res/                          # Icons, themes, layouts
│   └── AndroidManifest.xml           # Permissions + receiver registration
```

---

## 🎯 Problem Statement Alignment

| Suggested Direction (PS #6) | Our Implementation |
|---|---|
| Digital Arrest Scam Detection & Alerting | Real-time AI SMS classifier with instant on-device alerts |
| Citizen Fraud Shield | Web-based instant message checker, multi-channel by design |
| Geospatial Crime Pattern Intelligence | Live fraud hotspot map for law enforcement command centers |
| Fraud Network Graph Intelligence | Crowdsourced number reputation with automatic 3-strike escalation |

---

## 🚀 How To Set Up Locally

### Prerequisites
- Node.js 18+
- MongoDB Atlas account (free tier)
- Google Gemini API key
- Android Studio (for the mobile app)

### 1. Web Environment Setup

```bash
git clone https://github.com/Rampratap4780/scam-shield.git
cd scam-shield
npm install
```

Create a `.env.local` file in the root directory:

```env
MONGODB_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_gemini_api_key
JWT_SECRET=any_random_secret_string
SAFE_BROWSING_API_KEY=optional_google_safe_browsing_key
```

### 2. Run the Web App

```bash
npm run dev
```

Visit `http://localhost:3000`

| Route | Purpose |
|---|---|
| `/` | Landing/Welcome page |
| `/dashboard` | Law Enforcement Dashboard + Citizen Message Checker |
| `/download` | Android APK download + setup guide |

### 3. Deploy (Vercel)

Push to your repository, connect it on [vercel.com](https://vercel.com), add the same environment variables in the Vercel dashboard, and deploy. The app builds and redeploys automatically on every push.

### 4. Run the Android App

1. Open the `ScamShieldApp/` folder in Android Studio.
2. In `SmsReceiver.kt` and `CallReceiver.kt`, update the base URL:
   ```kotlin
   const val BASE_URL = "https://your-deployed-url.vercel.app"
   ```
3. Build and run on an emulator or physical device (min SDK 26 / Android 8.0+).
4. Open the app → tap **Enable Protection** → grant SMS, Call Log, and Notification permissions.
5. The app now silently protects the device in the background.

---

## 📈 Why This Approach Works

- **Explainability over raw scoring** — every verdict includes a plain-language reason, reducing alert fatigue and building citizen trust rather than blind reliance on a number.
- **Detection at the point of contact** — the entire system is architected to act before money moves, not to investigate after a complaint is filed.
- **Network effects against fraud** — every citizen report strengthens protection for every future recipient of that number, at zero marginal cost.

---

## 🔮 Future Scope

- **Native default-SMS integration** for full Google Play Store distribution compliance
- **Voice-call transcription** (Speech-to-Text) to extend detection to live/recorded audio scams
- **WhatsApp Business API integration** for direct citizen reporting and advisories on the platform where most messaging already happens
- **Multi-language citizen advisories** across 12+ regional languages via LLM-based translation
- **Cross-jurisdictional fraud network graph** to visualize scammer infrastructure spanning multiple cities/states
- **Direct NCRB / cybercrime portal integration** to generate court-admissible, auditable evidence packages automatically

---

<div align="center">

**Built on the belief that the best fraud prevention happens before the phone even rings.**

*Economic Times AI Hackathon 2.0 · 2026*

</div>