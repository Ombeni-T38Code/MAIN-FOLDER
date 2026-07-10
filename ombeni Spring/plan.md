# Plan: Spring of Hope Organization Website

Build a comprehensive website for "Spring of Hope," a non-profit organization. The site will focus on their mission, programs, and ways to get involved (donations, volunteering).

## Scope Summary
- **Hero Section:** Engaging introduction with a call to action.
- **Mission & Vision:** Clear statement of the organization's purpose.
- **Programs/Projects:** Showcase of the work they do (e.g., education, healthcare, clean water).
- **About Us:** Information about the team and history.
- **Get Involved:** Donation page/section and volunteer sign-up form.
- **Contact Us:** Location, phone, email, and a contact form.
- **Responsive Design:** Optimized for mobile, tablet, and desktop.

## Non-Goals
- Real payment processing (will use a mock/UI-only donation flow).
- Backend database persistence (Supabase is out of scope for this session).
- User accounts or login system.

## Assumptions
- The organization focuses on humanitarian aid/community support.
- Content will be generated based on standard non-profit patterns.

## Affected Areas
- `src/App.tsx`: Main routing and layout.
- `src/components/`: New components for sections (Hero, About, Programs, etc.).
- `src/pages/`: Main page views (Home, Donate, Contact).

## Phases

### Phase 1: Core Layout and Navigation
- Create a responsive `Navbar` and `Footer`.
- Set up basic routing in `App.tsx` (Home, About, Programs, Donate, Contact).
- **Owner:** `frontend_engineer`

### Phase 2: Home Page & Brand Identity
- Build the `Hero` section with a strong visual and "Donate Now" button.
- Implement the `Mission & Vision` section.
- Design a `Stats` section (e.g., "1000+ Lives Impacted").
- **Owner:** `frontend_engineer`

### Phase 3: Programs and Impact
- Create a `Programs` page/section showcasing specific initiatives with cards.
- Implement an `Impact` gallery or story section.
- **Owner:** `frontend_engineer`

### Phase 4: Involvement & Support
- Build a `Donate` page with suggested amounts and a mock form.
- Create a `Volunteer` form component.
- **Owner:** `frontend_engineer`

### Phase 5: Contact & Final Polish
- Implement the `Contact` page with a form and contact details.
- Review responsiveness and accessibility.
- Add subtle animations (e.g., using Framer Motion or CSS transitions).
- **Owner:** `frontend_engineer`

## Execution Handoff

**Plan status:** ready

**Dispatch order:**
1. frontend_engineer — Build the entire site structure and content.

**Per-agent instructions:**
### 1. frontend_engineer
- **Phases:** 1-5
- **Scope:** Create a multi-page feel using a single-page architecture or simple conditional rendering. Focus on a clean, professional "non-profit" aesthetic using Tailwind CSS and Lucide icons.
- **Files:**
    - `src/App.tsx`
    - `src/components/Navbar.tsx`
    - `src/components/Footer.tsx`
    - `src/components/sections/*.tsx` (Hero, About, Programs, DonateForm)
- **Depends on:** none
- **Acceptance criteria:**
    - Mobile-friendly navigation.
    - Functional-looking (mock) donation and contact forms.
    - Visually appealing layout that matches a "Spring of Hope" theme (likely greens/blues/whites).
