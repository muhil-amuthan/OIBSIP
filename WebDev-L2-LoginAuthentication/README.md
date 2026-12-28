# Login Authentication | LabPass

Oasis Infobyte Web Development & Designing — WebDev-L2-LoginAuthentication

Guide option A: local-only HTML/CSS/JavaScript authentication exercise. Password entries are salted and derived with PBKDF2-SHA-256 (210,000 iterations), not stored as plaintext. Duplicate email and password rules, generic failed login, dashboard redirect, session expiry and logout included.

## Run
From repository root, run `python3 -m http.server 8000`, then open `http://localhost:8000/WebDev-L2-LoginAuthentication/`.

## Walkthrough
1. Directly open dashboard.html before login: redirects to index.html.
2. Register a fictional email with valid password; try duplicate registration.
3. Try wrong password; login with correct one; logout; direct dashboard URL redirects.

**Demo only:** localStorage and sessionStorage are controlled by the browser, not a real server authorization boundary. Do not enter real credentials or store confidential data. Run on localhost or HTTPS for Web Crypto. Only demo data persists.

See the root README for verification and submission status. This is an internship learning project, not a certified production service.

## Browser test evidence

[Desktop screenshot](screenshots/desktop.jpg) · [Mobile screenshot](screenshots/mobile.jpg) · [CI run](https://github.com/muhil-amuthan/OIBSIP/actions/runs/52208186233)
