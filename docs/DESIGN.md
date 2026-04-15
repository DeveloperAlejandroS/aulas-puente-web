# Design System Document: High-End Social Editorial

## 1. Overview & Creative North Star: "The Ethereal Conduit"
The Creative North Star for this design system is **"The Ethereal Conduit."** In a world of cluttered social initiatives, this system stands apart through architectural silence and intentional transition. We are not just building a website; we are designing the "Bridge" mentioned in the concept—a space that feels both solid (professionalism) and light (hope).

To move beyond the "template" look, we utilize **Asymmetric Anchoring**. This means breaking the rigid 12-column grid with elements that bleed off-edge or overlap glass layers, creating a sense of movement and "passing through" a space. The aesthetic prioritizes high-contrast editorial scales, where massive headlines meet delicate, airy body text to convey authority and transparency.

---

## 2. Colors: Tonal Depth in Monochrome
While the palette is strictly black and white, we achieve "color" through light density and opacity.

### The Palette (Material Tokens)
*   **Primary:** `#000000` (The Anchor)
*   **Surface:** `#F9F9F9` (The Canvas)
*   **Surface Container Lowest:** `#FFFFFF` (The Highlight)
*   **Surface Container High:** `#E8E8E8` (The Shadow)
*   **Outline Variant:** `#C6C6C6` (The Ghost)

### The "No-Line" Rule
**Explicit Instruction:** Designers are prohibited from using 1px solid borders to section content. Boundaries must be defined solely through background color shifts. For instance, a `surface-container-low` section should sit directly against a `surface` background. Structure is felt, not seen.

### The "Glass & Gradient" Rule
To inject "soul" into a monochrome palette, we use **Glassmorphism** for all floating elements (modals, navigation bars, and featured cards). 
*   **Glass Specs:** Background: `rgba(255, 255, 255, 0.7)`, Backdrop-blur: `20px`, Border: `1px solid rgba(255, 255, 255, 0.3)`.
*   **CTAs:** Use a subtle linear gradient from `primary` (#000000) to `primary-container` (#3B3B3B) to prevent the black from feeling "dead" or flat on high-resolution displays.

---

## 3. Typography: Editorial Authority
We utilize **Inter** for its neutral, architectural precision. The hierarchy is designed to feel like a high-end monograph.

*   **Display Large (3.5rem / 56px):** Bold, -2% letter spacing. Used for mission statements.
*   **Headline Large (2rem / 32px):** Medium, -1% letter spacing. Used for section starts.
*   **Body Large (1rem / 16px):** Regular, 1.5 line height. This leading is non-negotiable to ensure the "hopeful and human" feel.
*   **Label Medium (0.75rem / 12px):** Bold, All Caps, +5% letter spacing. Used for navigational eyebrows (e.g., "IMPACTO").

---

## 4. Elevation & Depth: Tonal Layering
We avoid traditional drop shadows in favor of **Tonal Layering** and **Ambient Light**.

*   **The Layering Principle:** Depth is achieved by stacking. Place a `surface-container-lowest` (#FFFFFF) card on a `surface-container-low` (#F3F3F4) section. This creates a natural "lift" that mimics fine paper without the clutter of shadows.
*   **Ambient Shadows:** If an element must float (like a 'Donar' CTA), use an ultra-diffused shadow: `0px 20px 40px rgba(0, 0, 0, 0.04)`.
*   **The "Ghost Border":** If accessibility requires a container definition, use `outline-variant` at 20% opacity. Never use a 100% opaque border.
*   **The Bridge Transition:** Use motion to reinforce depth. As users scroll, glass layers should slide over solid layers with different parallax speeds, simulating a physical crossing.

---

## 5. Components

### Buttons: The Primary Actions
*   **Primary ('Donar'):** Strict Black (`primary`). Rectangular with `DEFAULT` (4px) roundedness. No shadow. On hover: Shift to `primary-fixed` (#5E5E5E).
*   **Secondary ('Ser Voluntario'):** Ghost style. `outline` at 20% opacity. On hover: `surface-container-high` background.
*   **Tertiary ('Participa'):** Text only, Bold `label-md`, with a 2px underline that expands from center on hover.

### Navigation: The Bridge Links
Items like 'Sobre el Programa' and 'Impacto' should be spaced with extreme horizontal padding. The active state is not a color change, but a 4px black dot (The Point of Connection) appearing below the text.

### Cards & Lists
*   **Forbid Dividers:** Do not use lines to separate 'Cómo Funciona' steps. Use the Spacing Scale (64px increments) to create "Islands of Information."
*   **Glass Cards:** Use for 'A Quién Ayudamos' profiles. This creates a sense of transparency and "Humanity" as the background textures/photos bleed through the frosted surface.

### Specialty Component: The Progress Bridge
Instead of a standard progress bar for 'Impacto', use a thin, 1px horizontal line that thickens to 4px as it reaches the "Goal" side, symbolizing the strengthening of the bridge.

---

## 6. Do's and Don'ts

### Do:
*   **Embrace Negative Space:** If a section feels empty, add more space, not more elements.
*   **Use Asymmetry:** Place a large `Display-lg` header on the left and start the body text on the 5th column of the grid.
*   **Human Photography:** Use high-contrast B&W photography with high grain. The subjects should be looking toward the content (The Bridge).

### Don't:
*   **No Grey Text:** For readability, keep body text at `on-surface` (#1A1C1C). Do not use light grey for body copy; it breaks the "Professional" pillar.
*   **No Sharp Shadows:** Never use the default browser `box-shadow`. If it looks like a shadow, it's too dark.
*   **No 100% Radius:** Avoid pill-shaped buttons unless they are small tags. The "Bridge" concept requires the architectural stability of the 4px (`DEFAULT`) corner.