# 📹 Page Pulse — Loom Demo & Walkthrough Script

> **Digital Heroes SDE Qualification Task B Deliverable**  
> Target Duration: 2–3 minutes  
> Presenter: SDE Candidate  

---

## 🎬 Video Recording Script & Scene-by-Scene Guide

### Scene 1: Introduction & Live Demonstration (0:00 – 1:00)
- **Visual**: Screen recording showing the deployed Page Pulse web application on desktop browser.
- **Script**:
  > *"Hi Digital Heroes team! Today I am presenting Page Pulse, a real-time web auditor built for the Software Development Engineer qualification task. Page Pulse accepts any URL, fetches the document, parses the DOM, and returns a 7-metric diagnostic audit report."*
- **Action**:
  1. Type `https://digitalheroesco.com` into the URL search bar and click **Run Audit**.
  2. Highlight the response latency (e.g. ~142ms), HTTP status 200 OK, single H1 count, word count, and title/meta tags.
  3. Click on the **Missing Alt Text** metric card to open the modal showing images missing `alt` attributes.

### Scene 2: Demonstrating Error Handling & Edge Cases (1:00 – 1:45)
- **Visual**: Testing failure scenarios on the live interface.
- **Script**:
  > *"Handling failure cases gracefully is a core requirement of Role 03. Let's trigger a couple of deliberate failure cases."*
- **Action**:
  1. Type an invalid URL string e.g. `invalid-domain-test-xyz` -> Shows `400 Bad Request / INVALID_URL` alert card with retry option.
  2. Click the quick preset test buttons to show instant switching and audit history stored in localStorage.

### Scene 3: Self-Critique & What I Would Change With Another Day (1:45 – 2:45)
- **Visual**: Open code editor showing `server/src/services/auditService.js`.
- **Script**:
  > *"Now, looking at the code, if I had another day to refine this project, here is the key architecture improvement I would make:*
  >
  > *Currently, Page Pulse uses Cheerio for lightweight HTML parsing. While Cheerio is blazingly fast (~10ms execution) and low-resource, it only parses initial server-side rendered HTML. Modern single-page applications (SPAs) built with Client-Side Rendering (CSR) often mount title tags and main content dynamically via JavaScript after the initial HTML load.*
  >
  > *With an extra day, I would introduce a **Hybrid Parsing Engine**:*
  > 1. *Attempt initial ultra-fast extraction with Cheerio.*
  > 2. *If the DOM body is sparse or missing H1/content, fall back to a headless browser worker queue (such as Playwright or Puppeteer) to render dynamic JS before parsing.*
  > 3. *Implement Redis caching for audited URLs with a 15-minute TTL to prevent redundant network fetches for popular domains."*

### Scene 4: Conclusion & Verification (2:45 – 3:00)
- **Visual**: Scroll to the footer showing `"Built for Digital Heroes Training Task"` linked to `https://digitalheroesco.com`.
- **Script**:
  > *"Finally, as required by the build guidelines, the footer includes the visible credit line linked directly to digitalheroesco.com. Thank you for your time and review!"*
