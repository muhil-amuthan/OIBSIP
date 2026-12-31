# OIBSIP · Web development and design

Muhil Amuthan M · Oasis Infobyte internship projects

This workspace contains seven browser projects and one full-stack pizza ordering app. The [project hub](index.html) links the exercises by level. The repository retains its original Circuitly history.

## Choose a project

| Level | Project | What to explore |
| --- | --- | --- |
| 1 | [Landing page](WebDev-L1-LandingPage/) | Page layout and navigation |
| 1 | [Real live portfolio](https://muhil-dev.vercel.app/) · [Internship HTML/CSS version](WebDev-L1-Portfolio/) | My original public portfolio is the main link; local source remains available for the internship task. |
| 1 | [Temperature converter](WebDev-L1-TemperatureConverter/) | Numeric input and unit conversion |
| 2 | [Calculator](WebDev-L2-Calculator/) | Arithmetic operations and display state |
| 2 | [Tribute page](WebDev-L2-TributePage/) | Content structure and responsive presentation |
| 2 | [To-do app](WebDev-L2-ToDoApp/) | Task creation and completion |
| 2 | [Login authentication](WebDev-L2-LoginAuthentication/) | A browser exercise for use with fictional credentials |
| 3 | [OvenLab pizza delivery](WebDev-L3-PizzaDelivery/README.md) | Pizza builder, order tracking, stock updates and Razorpay test checkout |

## Run the hub and Levels 1–2

Serve the repository root before adding private configuration for Level 3. The static projects require no npm installation to view.

```bash
git clone https://github.com/muhil-amuthan/OIBSIP.git
cd OIBSIP
python3 -m http.server 8123 --bind 127.0.0.1
```

Open http://127.0.0.1:8123/ and choose a project. Keep the server running while you run the browser checks from a second terminal at the repository root.

```bash
npm install
npx playwright install chromium
npm test
npm run test:browser
```

The [browser checks](tests/browser-check.mjs) use port 8123 by default. Set `TEST_BASE_URL` if the server uses another address. Use `node scripts/build-static.mjs` to prepare the static site. The static build excludes the Level 3 server.

## Run Level 3 separately

Stop the root directory server before creating private environment files. Follow the [OvenLab setup guide](WebDev-L3-PizzaDelivery/README.md) for Node.js 22+, a dedicated MongoDB replica set, SMTP and Razorpay **test mode**. Keep credentials out of Git.

## Verification and submission

- [Browser CI for Levels 1–2](https://github.com/muhil-amuthan/OIBSIP/actions/runs/52208186233) covers the seven static exercises. The individual folders contain desktop and mobile screenshots.
- [OvenLab CI](https://github.com/muhil-amuthan/OIBSIP/actions/runs/52209054678) covers MongoDB integration with mock email and payment providers and a React production build. SMTP delivery and provider-backed test checkout still require separate credentials.
- The [recording workflow](https://github.com/muhil-amuthan/OIBSIP/actions/workflows/record-demos.yml) creates silent MP4 demonstrations with title cards. Review each recording and be ready to explain the implementation before posting.

The internship requires one complete web level. Use the [submission checklist](SUBMISSION_CHECKLIST.md) to track videos, LinkedIn posts, peer feedback and official submission separately. The offer email lists **15 January 2027** as the deadline.

[MIT license](LICENSE)
