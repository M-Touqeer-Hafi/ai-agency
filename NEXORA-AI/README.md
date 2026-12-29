# NEXORA AI — The Future of Intelligence

A premium, responsive AI agency landing page built with HTML5, CSS3, vanilla JavaScript, Three.js, GSAP, ScrollTrigger, Lenis and Font Awesome.

## Features

- Interactive Three.js neural sphere and digital network
- Cinematic GSAP entrance and scroll animations
- Lenis smooth scrolling
- Responsive navigation and mobile menu
- 3D tilt cards and holographic visual treatments
- Animated statistics and technology interactions
- Accessible reduced-motion support
- Validated contact form with WhatsApp handoff
- GitHub Pages-ready relative asset paths

## Project structure

```text
NEXORA-AI/
├── index.html
├── css/style.css
├── js/main.js
├── js/three-scene.js
├── js/animations.js
├── assets/images/
├── assets/models/
└── README.md
```

## Run locally

Use a local static server instead of opening `index.html` directly:

```bash
cd NEXORA-AI
python -m http.server 8080
```

Open `http://localhost:8080`.

## WhatsApp setup

In `js/main.js`, replace:

```javascript
const phoneNumber = "YOUR_WHATSAPP_NUMBER";
```

with an international-number string, for example `"15551234567"` (country code and number without `+`, spaces or dashes). If left unchanged, the WhatsApp URL opens without a recipient so the visitor can choose or replace the placeholder manually.

The form only prepares a pre-filled WhatsApp message. It does not send or claim to deliver the message automatically.

## Deploy to GitHub Pages

1. Create a GitHub repository and push the project.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose the branch containing the project and select the repository root.
5. Save. GitHub Pages will publish the repository.

If the `NEXORA-AI` folder is the repository root, serve `index.html` from that root. If it is a subfolder, publish the repository root and open `/NEXORA-AI/`.

## Demo content

Project cards, statistics and testimonials are clearly labeled as demonstration or fictional content. The sample agency email and social links are placeholders.
