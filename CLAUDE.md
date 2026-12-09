# CLAUDE.md — rules for this project

This is a **sample (demo) one-page website** for a fictional coaching class,
"Sahyadri Science Academy", Satara. It is shown to local coaching classes and
tutors as an example. It is not a real client's site.

## The owner
- A beginner who cannot code and works only from an Android tablet.
- Explain everything in plain, simple English. Do the building and testing yourself.
- Be honest: never say "it looks fine" without actually checking (screenshots
  at 360px and desktop width). Say clearly what could not be tested.

## Hard rules
1. **Static only.** HTML, CSS and a little plain JavaScript. Keep to as few files
   as possible: `index.html`, `style.css`, `script.js`.
2. **No backend of any kind.** No frameworks, no build tools, no database,
   no logins, no payments, no server code, no form that sends data anywhere.
3. **Enquiries go through a plain WhatsApp link** (`https://wa.me/<number>?text=...`)
   with a pre-filled message. The placeholder number is `910000000000`.
4. **Mobile first.** Must look good at 360px wide, and also on desktop.
   Test both, in light and dark mode, in both languages.
5. **Two languages: English and Marathi.** Every visible text must have both.
   English text lives in `index.html` (elements with `data-i18n="key"`);
   Marathi lives in the `MR` object in `script.js` under the same key.
   Write natural Marathi, not word-for-word translation. Font: Noto Sans Devanagari.
6. **No real people or businesses.** No real names, real institute names, copied
   logos, copied text, copyrighted images or stock photos. Use CSS shapes/icons.
7. **No fake reviews or testimonials**, and no made-up results or toppers.
8. **No "lorem ipsum"** or other filler. Every word must be sensible sample copy.
9. Keep the slim "this is a sample website" banner at the top, and keep sample
   details (batches, fees, phone, address) clearly labelled as not real.
10. Design: forest green + saffron, "sun rising behind Sahyadri hills" idea,
    light and dark mode. Keep it clean and distinctive, not a generic template.

## After every edit
- **List every file you changed** and say in one line what changed in each.
- Re-test what the change could affect (links, language toggle, WhatsApp
  button, 360px and desktop layout) and report honestly.
