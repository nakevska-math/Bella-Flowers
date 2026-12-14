# Spec for bella-flower-shop-website

branch: claude/feature/bella-flower-shop-website

## Summary
Build a static, front-end-only website for "Bella", a flower shop, using only plain HTML, CSS and JavaScript, with no frameworks, build tools or backend. The site presents the shop's brand, shows a product section with sample bouquets, and offers a bouquet reservation form. The form checks input and gives on-page feedback, but it does not submit anywhere yet. The products are shown for display only: no cart, checkout or filtering is required at this stage.

## Functional Requirements
- **Single-page layout** with these sections, in order:
  - Header with the "Bella" name or logo and navigation links to each section
  - Hero / welcome section with a short tagline and a call-to-action that scrolls to the reservation form
  - Products section
  - Bouquet reservation section
  - About / contact section (short description, address, phone, opening hours as placeholder content)
  - Footer with the shop name, copyright year and placeholder social links
- **Navigation**
  - Nav links scroll smoothly to their sections.
  - On small screens the navigation collapses into a toggle (hamburger) menu that opens and closes.
- **Products section (display only)**
  - Shows a grid of at least 6 product cards.
  - Each card shows an image (or placeholder), bouquet name, short description and price.
  - Each card may have a "Reserve" button that scrolls to the reservation form and pre-selects that bouquet. This is the only interaction required here.
  - No cart, checkout, filtering, sorting or search.
- **Bouquet reservation form**
  - Fields:
    - Full name (required)
    - Email (required, valid format)
    - Phone number (required, digits and common phone characters only)
    - Bouquet choice (required, dropdown filled with the same bouquets as the product section)
    - Quantity (required, whole number, minimum 1, sensible maximum such as 20)
    - Pickup or delivery date (required, cannot be in the past)
    - Pickup or delivery option (required, radio choice)
    - Delivery address (required only when "delivery" is selected; hidden or disabled otherwise)
    - Message / special requests (optional, with a character limit)
  - Validation runs on submit and gives clear inline error messages next to each invalid field.
  - On valid submit, the form shows an on-page success message that sums up the reservation and then resets. No data is sent to a server.
  - The submit button is protected against accidental double submits.
- **Visual design**
  - A soft, floral look that fits the "Bella" brand (consistent colours, readable typography).
  - Responsive layout that works on mobile, tablet and desktop widths.
- **Accessibility**
  - Semantic HTML landmarks, labels tied to every form field, alt text on images, visible focus states, and enough colour contrast.
  - Error messages are announced to assistive technologies.
- **Tech constraints**
  - Only HTML, CSS and vanilla JavaScript. No external frameworks or libraries.
  - The site works when the HTML file is opened directly in a browser.

## Possible Edge Cases
- User submits the form with all fields empty.
- Email lacks "@" or a domain, or has spaces at the start or end.
- Phone contains letters or is too short.
- Quantity is 0, negative, a decimal, or above the maximum.
- Date is in the past, or today's date near midnight.
- User picks "delivery", types an address, then switches to "pickup": the address should no longer be required or validated.
- Message exceeds the character limit.
- "Reserve" is clicked on a product card when the form already has a different bouquet selected.
- Double-clicking the submit button.
- JavaScript disabled: content and the form should still be readable and usable with the browser's built-in validation.
- Very narrow screens (around 320px) and very wide screens.
- Product images fail to load: the layout should not break.

## Acceptance Criteria
- Opening the main HTML file in a modern browser shows all sections listed above with "Bella" branding.
- Navigation links scroll to the right sections; the mobile menu opens and closes on small screens.
- The products section shows at least 6 cards with image, name, description and price.
- Clicking "Reserve" on a product scrolls to the form with that bouquet pre-selected.
- Submitting an invalid form shows a specific inline error for each invalid field and no success message.
- Submitting a valid form shows a success message summing up the reservation, and the form resets.
- The delivery address is required only when delivery is selected.
- Past dates are rejected.
- The layout is usable without horizontal scrolling at mobile, tablet and desktop widths.
- No external frameworks or libraries are used.

## Open Questions
- Are there real brand assets (logo, colours, fonts, photos), or should placeholders be used?
- What bouquets, descriptions and prices should be shown, or is sample content fine for now?
- Should the site be single-language (English), or does it need another language as well?
- What are the real shop details (address, phone, opening hours, social links)?
- Is there a minimum lead time for reservations (for example, at least 1 day ahead) or a limit on how far ahead people can book?
- Should the form later send reservations by email or to a backend service? (Out of scope for now.)
- Should reservations be kept in the browser (for example, local storage) in the meantime, or not stored at all?

## Testing Guidelines
Create a test file(s) in the ./tests folder for the new feature and create meaningful tests for the following cases, without going too heavy:
- Form validation accepts a complete, valid reservation.
- Each required field shows an error when left empty.
- Invalid email and phone formats are rejected.
- Quantity outside the allowed range, or not a whole number, is rejected.
- Past dates are rejected; today and future dates are accepted.
- Delivery address is required only when "delivery" is selected.
- Message longer than the limit is rejected.
- The bouquet dropdown options match the products shown in the product section.
- Clicking "Reserve" on a product pre-selects that bouquet in the form.
