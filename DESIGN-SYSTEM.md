# CyberShield design system

These tokens and reusable patterns are taken from the current app styles in `app/globals.css`.

## Colors

| Role | Token | Value | Use |
|---|---|---|---|
| Primary | `--navy` | `#0b1d32` | Brand, header actions, footer |
| Secondary | `--cyan` | `#19bfd0` | Main call-to-action gradient and highlights |
| Accent | `--blue` | `#1682d4` | Secondary emphasis and interactive accents |
| Background | `--pale` / white | `#f4f8fa` / `#ffffff` | Quiet panels / page and card surfaces |
| Text | `--ink` / `--muted` | `#12283f` / `#6e7e8d` | Main text / supporting text |
| Error | `--red` | `#c54c57` | Form and request errors |
| Success | `--green` | `#15845b` | Completed or positive status |
| Warning | `--orange` | `#c77b22` | Caution and attention states |
| Border | `--line` | `#e5ebef` | Card and control boundaries |

## Typography

- **Font families:** Manrope for display headings; DM Sans for body text and controls; system sans-serif fallbacks.
- **Headings:** Manrope 700–800. Hero headings scale from 41–61px; page headings scale from 34–45px; card headings are about 13–19px.
- **Body:** DM Sans, normally 15px at the document level; compact card copy ranges from 10–13px with 1.6–1.75 line height.
- **Buttons:** DM Sans, 12px, weight 700.
- **Small text:** DM Sans, 8–10px for eyebrow labels (bold uppercase with 1.1–1.5px tracking); helper and breadcrumb text is typically 9–11px.

## Reusable components

- **Navbar and footer:** shared site navigation, brand mark, page links, and educational safety disclaimer.
- **Buttons and links:** primary teal gradient, dark primary, and white bordered secondary variants with clear hover and disabled states.
- **Cards:** feature, incident/safety guide, recommendation, privacy setting, action plan, and vulnerability cards share white surfaces, a light border, and compact spacing.
- **Assessment controls:** question card, answer choices, progress bar, and previous/next actions.
- **Recovery checklist:** seven checkable tasks, progress feedback, and reset action backed by shared context.
- **Forms and status:** visible labels, focusable controls, inline error feedback, and empty/loading states.
- **Account and chat:** protected action-plan editor/list and accessible chat message, status, input, and error components.

## Layout and interaction

- Center content at a maximum width of about 1,160px, with desktop columns for dashboard/account panels.
- Below 680px, collapse multi-column layouts to one column and keep controls usable on narrow screens.
- Use short hover transitions; honor `prefers-reduced-motion` by reducing transitions and smooth scrolling.
