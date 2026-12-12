# Amba Dialysis Speciality Clinic — website

The official bilingual (English / አማርኛ) website for Amba Dialysis Speciality Clinic, Addis Ababa, Ethiopia.

Built with TanStack Start (React 19), Tailwind CSS and the Base44 backend.

## Pages

| Page | URL |
| --- | --- |
| Home | `/` |
| About Us | `/about` |
| Services | `/services` |
| Departments | `/departments` |
| Our Doctors | `/doctors` |
| Our Vision | `/vision` |
| Contact & Appointments | `/contact` |
| Privacy Policy | `/privacy-policy` |
| Terms of Use | `/terms-of-use` |
| Accessibility | `/accessibility` |
| Medical Disclaimer | `/medical-disclaimer` |

## What works

- English / Amharic switch in the top bar; the choice is remembered in the browser and `html lang` is updated.
- Appointment and referral requests are saved to the `AppointmentRequest` entity and shown with a "what happens next" confirmation. A WhatsApp-prefilled button sends the same details as an alternative.
- Sundays and past dates are rejected in the appointment form, and a hidden honeypot field blocks simple spam bots.
- Call, WhatsApp and email links everywhere, a sticky mobile action bar, and a floating WhatsApp button.
- Opening-hours table with today's row highlighted and an Open now / Closed now badge computed in Addis Ababa time (EAT, UTC+3).
- Site search with instant suggestions across services, doctors, FAQs and pages.
- "Inside Our Clinic" gallery with a keyboard-accessible lightbox.
- Doctor cards with a profile drawer and a "book with this doctor" link that pre-fills the form.
- Google Map embed, street-approach photo and Get Directions links.
- SEO: per-page titles and descriptions, Open Graph / Twitter cards, MedicalClinic JSON-LD, `robots.txt`, `sitemap.xml`, hreflang links.

## Replacing the placeholders

All placeholders are marked in the code with a `PLACEHOLDER` comment and are centralised in `src/lib/content/index.js` (`IMAGES`, `GALLERY`).

1. **Logo** — the clinic's own `logo.jpg` is used in the header, the footer and as the favicon. It is served from `LOGO` in `src/lib/content/index.js`; change that URL to swap it.
2. **Clinic photographs** — every photograph in the brief is now the clinic's own: exterior, courtyard, covered entrance with seating, street approach, the dialysis ward, the long ward view, the unit toward the entrance and the treatment room. They are served from `IMAGES` in `src/lib/content/index.js`; change a URL there to swap a photo.
3. **Service photographs** — laboratory, ultrasound and X-ray images are still stand-ins, marked with a `PLACEHOLDER` comment in `ServicesSection.jsx`. Internal medicine uses the consultation stand-in.
4. **Doctor photographs** — doctor cards use initials avatars by design. Real photos can be added to `DoctorCard.jsx` in place of the initials circle.
5. **Written street address** — the site shows "Addis Ababa, Ethiopia" until a written address is provided. Change `CLINIC.address` in `src/lib/content/index.js` and it updates everywhere.
6. **Clinic tour videos** — the four `.MOV` clips still need converting to compressed MP4/WebM with poster images before they can go in the gallery; they are not on the site yet.

## Content

All English copy lives in `src/lib/content/en.js` and all Amharic copy in `src/lib/content/am.js`. Both files share the same shape, so a change in one should be mirrored in the other. Contact details, opening hours and map coordinates live in `src/lib/content/index.js`.

## Appointment notifications

Each submitted request is saved to the `AppointmentRequest` entity (visible to clinic admins in the app's data view) and a notification is sent to the clinic's Gmail inbox (`CLINIC.email`) through the connected Gmail account (`src/lib/gmail.server.js`). If Gmail sending ever fails, the saved request is still the reliable record.

## Local development

```bash
npm ci
base44 login   # once per machine
base44 link    # once per clone
base44 dev
```

`npm run build` produces the deployable build, and `base44 deploy` (or the Publish button in the editor) publishes it.
