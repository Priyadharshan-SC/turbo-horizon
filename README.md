# TURBO HORIZON 1.0 — GOTHAM PROTOCOL

Official event website for **TURBO HORIZON 1.0**, a six-hour student innovation hackathon hosted at **KPR Institute of Engineering and Technology** (Arasur, Coimbatore, Tamil Nadu).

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
│   └── track-iot-bg.jpg         # IoT division macro circuit backdrop
└── favicon.svg                  # Original Turbo Horizon insignia favicon
src/
├── config/
│   └── eventConfig.ts           # Centralized organizer configuration (dates, links, tracks, FAQs)
├── hooks/
│   └── usePrefersReducedMotion.ts
├── components/
│   ├── BrandInsignia.tsx        # Original geometric emblem
│   ├── SectionHeader.tsx
│   ├── Navbar.tsx
│   ├── HeroSection.tsx
│   ├── MissionBriefing.tsx
│   ├── TrackVisual.tsx
│   ├── TrackCard.tsx
│   ├── TracksSection.tsx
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

- `registrationUrl`: Set to `null` while pending (displays `REGISTRATION LINK WILL BE ANNOUNCED BY THE ORGANIZERS.` and disables submission). Replace with the verified registration URL when ready.
- `eventYear` / `eventDateLabel` / `eventDateNote`: Update once the exact event year is finalized.
- `socialLinks`: Empty by default; add verified organizer URLs to render social links in the footer.

## Licensing & Attribution

See [ASSETS_ATTRIBUTION.md](./ASSETS_ATTRIBUTION.md) for asset sourcing and licensing details.
