# TURBO HORIZON 1.0 — GOTHAM PROTOCOL

Official event website for **TURBO HORIZON 1.0**, a 24-hour hackathon presented by Neuranest Department Association with 18 hours online from registration and a six-hour final hosted at **KPR Institute of Engineering and Technology** (Arasur, Coimbatore, Tamil Nadu).

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Typography:** Oswald, Space Grotesk, JetBrains Mono (Google Fonts)
- **Icons:** Lucide React
- **Motion:** Framer Motion + accessible `prefers-reduced-motion` support

## Project Structure

```text
public/
├── assets/
│   ├── hero-skyline.jpg         # Hero & CTA nocturnal skyline backdrop
│   ├── registration-qr.png      # Scannable QR code for registration link
│   └── track-iot-bg.jpg         # IoT division macro circuit backdrop
└── favicon.svg                  # Original Turbo Horizon insignia favicon
src/
├── config/
│   └── eventConfig.ts           # Centralized organizer configuration (dates, links, tracks, FAQs)
├── hooks/
│   └── usePrefersReducedMotion.ts
├── components/
│   ├── BrandInsignia.tsx        # Original geometric emblem
│   ├── GlobalSpotlight.tsx      # GPU-accelerated smooth cursor searchlight
│   ├── ScrollProgress.tsx       # Top viewport scroll progress indicator
│   ├── MissionCountdown.tsx     # Configurable live 6-hour countdown clock
│   ├── SectionHeader.tsx
│   ├── Navbar.tsx               # Active-section highlighting & mobile drawer
│   ├── RegistrationModal.tsx    # Gotham QR & direct link registration modal
│   ├── StatementModal.tsx       # Hardware/Software statement preview countdown
│   ├── HeroSection.tsx
│   ├── MissionBriefing.tsx
│   ├── TrackVisual.tsx
│   ├── TrackCard.tsx            # Interactive spotlight & inspectable specs
│   ├── TracksSection.tsx        # Filterable six technology divisions
│   ├── TimelineSection.tsx
│   ├── PrizeSection.tsx
│   ├── RegistrationSection.tsx
│   ├── EquipmentChecklist.tsx   # Interactive checklist persisted in localStorage
│   ├── VenueSection.tsx
│   ├── FAQSection.tsx
│   ├── FinalCTA.tsx
│   └── Footer.tsx
├── App.tsx
├── index.css
└── main.tsx
```

## Installation & Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the local development server:
   ```bash
   npm run dev
   ```

3. Lint and check TypeScript + production bundle:
   ```bash
   npm run lint
   npm run build
   ```

4. Preview the production build locally:
   ```bash
   npm run preview
   ```

## Organizer Configuration (`src/config/eventConfig.ts`)

All event metadata is centralized in `src/config/eventConfig.ts` so organizers can update details without touching UI components:

- `registrationUrl`: Official registration link (`https://forms.gle/QuuzfRWD3ozsdpG76`), opened via the `REGISTER VIA LINK` button inside `RegistrationModal`.
- `registrationQrImage`: Configured to `'/assets/registration-qr.png'` (generated via Python `qrcode` from `registrationUrl`). Set to `null` if you need to display the placeholder state instead.
- `eventStartIso`: Set to `null` (counts down live to February 6 of `eventYear`). Set an ISO 8601 timestamp (e.g., `'2027-02-06T09:00:00+05:30'`) to lock onto the exact launch hour and 6-hour sprint countdown.
- `eventYear` / `eventDateLabel`: Configured to `2027` and `February 6` for the on-site final. Statement release overrides retain the January 7 preparation reference (December 24 and 31, 2026, IST).
- `socialLinks`: Empty by default; add verified organizer URLs to render social links in the footer.

## Licensing & Attribution

See [ASSETS_ATTRIBUTION.md](./ASSETS_ATTRIBUTION.md) for asset sourcing and licensing details.
