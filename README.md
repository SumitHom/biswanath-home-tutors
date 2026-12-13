# Biswanath Home Tutors

A simple static website to test demand for home tutoring in Biswanath Chariali and nearby areas.

## Files

- `index.html` — website content and enquiry forms
- `styles.css` — responsive styling
- `script.js` — form validation and WhatsApp message generation
- `config.js` — site owner configuration

## Configure WhatsApp

1. Open `config.js`.
2. Set `whatsappNumber` to your number in international format, without `+`, spaces or dashes.
3. Example format for India: `919876543210`.
4. Save and commit the change.

The forms open WhatsApp with a pre-filled message. The visitor must press Send. The website does not store form submissions or upload them to a database.

## Test locally

Open `index.html` in a browser. For a local development server, run:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploy

For a free static deployment connected to GitHub, Cloudflare Pages can deploy this repository when you push commits. Create a Pages project, connect the GitHub repository, choose the production branch (usually `main`), and set the build command to none and the output directory to `/`.

**Hosting note:** GitHub Pages' published usage policy says it is not intended or allowed as free hosting for an online business or a site primarily facilitating commercial transactions. Since this project is intended to validate a tutoring service, use a host whose terms permit that use (for example, check the current Cloudflare Pages terms) rather than assuming GitHub Pages is suitable.

## Before publishing

- Replace the WhatsApp placeholder in `config.js`.
- Confirm the service name and areas served.
- Do not publish tutor phone numbers or student details without consent.
- Do not claim tutors are available until availability is verified.
- Add a privacy notice and contact details before collecting real enquiries at scale.
