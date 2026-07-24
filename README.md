# ⚡ Page Pulse — Real-Time Web Auditor & Analysis Engine

> **Digital Heroes Internship Qualification Task Kit — ROLE 03: Software Development (SDE)**  
> Production-grade, full-stack web page auditing platform built with **React 19**, **Vite**, **Tailwind CSS**, **Framer Motion**, **Node.js**, **Express**, **Cheerio**, **Axios**, and **Jest + Supertest**.

---

## 🔗 Live Build Verification & Assignment Compliance

As required by the Digital Heroes SDE qualification guidelines for public live builds:
- **Mandatory Footer Line**: *"Built for Digital Heroes Training Task"* linked to [`https://digitalheroesco.com`](https://digitalheroesco.com).
- **Target Assessment Role**: Role 03 — Software Development (SDE)

---

## 📁 Monorepo Folder Structure

```text
Page-Pulse/
│
├── frontend/                              # React 19 + Vite + Tailwind CSS Application
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── vercel.json                        # Vercel deployment spec
│   ├── .env
│   ├── .env.example
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx                 # Glassmorphic header & branding
│   │   │   ├── AuditInput.jsx             # URL Search Bar with Ctrl+K shortcut
│   │   │   ├── MetricCard.jsx             # Diagnostic metric card displaying actual text
│   │   │   ├── AuditReport.jsx            # Detailed audit analysis dashboard
│   │   │   ├── SeoScoreGauge.jsx         # Transparent SEO Health Score (0-100)
│   │   │   ├── EmptyState.jsx            # Pre-audit SaaS Showcase
│   │   │   ├── ExportMenu.jsx            # Copy/Download JSON, MD, PDF export suite
│   │   │   ├── ImageListModal.jsx        # Image accessibility modal
│   │   │   ├── SkeletonReport.jsx        # Loading states
│   │   │   ├── ErrorAlert.jsx            # Friendly, actionable error cards
│   │   │   ├── HistoryList.jsx           # LocalStorage audit history
│   │   │   └── Footer.jsx                # Digital Heroes compulsory link
│   │   ├── services/
│   │   │   └── api.js                     # Axios API client
│   │   ├── utils/
│   │   │   └── seoScoreCalculator.js    # Transparent score breakdown (+/-)
│   │   ├── App.jsx                        # Main application container
│   │   ├── index.css                      # Tailwind styling & glassmorphism
│   │   └── main.jsx
│   └── index.html
│
├── backend/                               # Node.js + Express REST API
│   ├── package.json
│   ├── server.js                          # Main backend entrypoint listener
│   ├── render.yaml                        # Render deployment spec
│   ├── .env
│   ├── .env.example
│   ├── jest.config.js
│   ├── src/
│   │   ├── controllers/
│   │   │   └── auditController.js
│   │   ├── routes/
│   │   │   └── auditRoutes.js
│   │   ├── services/
│   │   │   └── auditService.js            # Cheerio DOM parser & SPA detector
│   │   ├── middleware/
│   │   │   └── errorHandler.js            # Centralized Express error handler
│   │   └── utils/
│   │       └── urlValidator.js            # URL Normalizer & SSRF/Domain validator
│   └── tests/
│       └── audit.test.js                  # 9/9 Jest & Supertest integration tests
│
├── README.md                              # Comprehensive documentation
├── LOOM_WALKTHROUGH.md                    # 3-Minute Loom video script & guide
└── .gitignore                             # Git ignore rules
```

---

## 🚀 Quick Start Guide

### 1. Backend Setup (`backend/`)
```bash
cd backend
npm install
npm run dev
```
*Backend API server starts at `http://localhost:5000`*

### 2. Frontend Setup (`frontend/`)
```bash
cd frontend
npm install
npm run dev
```
*Frontend dev server starts at `http://localhost:5173`*

---

## ⚙️ Environment Variables Configuration

### Backend (`backend/.env`)
```env
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
REQUEST_TIMEOUT_MS=10000
```

### Frontend (`frontend/.env`)
```env
VITE_API_URL=http://localhost:5000/api
```

---

## 📌 Features & Key Audit Metrics

1. **HTTP Status Code**: Evaluates HTTP response codes (`200 OK`, `301/302 Redirects`, `404 Not Found`, `500 Error`).
2. **Response Latency**: Measures precise HTTP fetch response time in milliseconds.
3. **Page Title**: Extracts document `<title>` text (with OpenGraph and Twitter Card fallbacks) and displays exact character length.
4. **Meta Description**: Extracts `<meta name="description">` text (with OpenGraph fallbacks) or alerts if missing.
5. **H1 Tag Hierarchy**: Counts `<h1>` tags and extracts H1 text strings.
6. **Image Accessibility Audit**: Scans `<img>` elements, resolves relative paths against base URL (`https://example.com/assets/logo.png`), counts total images, flags missing `alt` attributes, and opens a detailed modal.
7. **Body Text Word Count**: Calculates readable body text volume (stripping scripts, styles, and SVGs).
8. **Client-Side Rendering (SPA / CSR) Detection**: Automatically detects React, Vue, Angular, Next.js, and Vite SPAs and displays a prominent notice rather than reporting misleading thin content.
9. **Transparent 0-100 SEO Score**: Calculates health score with explicit addition/deduction line items (`+20`, `-15`, `-10`, etc.).
10. **Export & Sharing Suite**: Export raw JSON, download `.json` files, copy Markdown report, or print to PDF.
11. **Keyboard Shortcuts**: Press `Cmd/Ctrl + K` or `/` to focus the search bar from anywhere on the page.

---

## 🛡️ Failure & Edge Case Handling

- **Invalid URLs**: Validates URL structure and returns a friendly error: *"The URL entered isn't valid. Please enter a complete website address such as https://github.com"*.
- **Timeouts**: 10-second threshold returning `504 Gateway Timeout`.
- **Non-HTML Responses**: Rejects PDFs/JSON/binaries returning `415 Unsupported Media Type`.
- **DNS / Network Errors**: Catches host lookup failures (`ENOTFOUND`) and connection refusals (`ECONNREFUSED`).

---

## ⚠️ Known Limitations

- **Client-Side Rendered (CSR / SPA) Websites**:
  Page Pulse performs fast in-memory HTTP stream parsing with Cheerio. Single-Page Applications (SPAs) built with React, Vue, or Angular that mount content dynamically via client-side JavaScript will contain minimal static HTML nodes upon initial fetch.
  - **Engine Solution**: Page Pulse detects SPA framework roots (`#root`, `#app`, `#_next`) and displays a clear notice: *"This website appears to render most content using JavaScript (Client-Side Rendering). Results are based on the initial static HTML response."*

---

## 📐 3 Key Architectural & Design Decisions

1. **Cheerio Stream Parsing Over Heavy Headless Browsers**:
   Cheerio executes DOM extraction in memory in ~10ms with minimal CPU/RAM usage compared to Chromium-based headless runners like Puppeteer.
2. **Status-Preserving Axios Transport with Failure Normalization**:
   Configured Axios with `validateStatus: () => true` to capture HTTP status codes (such as `404 Not Found` or `500 Error`) as valid audit findings rather than throwing unhandled server exceptions.
3. **Transparent Point Addition/Deduction Breakdown**:
   Constructed an expandable score panel showing exact additions (`+20`) and penalties (`-15`), making score calculation 100% transparent.

---

## 🤖 AI Usage Disclosure

I used ChatGPT to assist with brainstorming, debugging deployment issues, reviewing code structure, improving documentation, and refining the user interface. All implementation decisions, integration, testing, debugging, and final code modifications were completed by me after reviewing and validating the suggestions.

---

## 🧪 Testing

Run backend unit and integration tests using Jest & Supertest:
```bash
cd backend
npm test
```
*All 9 unit and integration tests pass with 100% success.*

---

## 📜 Footer Compliance Note
*Built for Digital Heroes Training Task* — [`https://digitalheroesco.com`](https://digitalheroesco.com)

