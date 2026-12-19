# GifterGateway

TimeLine full day<br>
Start Date : 21/12/2026<br>
End Date : 22/12/2026 (EOD)<br>

# Developer Team
Developer Team:Vijay,Rahul,Dhiraj,Saakshi-C,Saakshi-K,Tirthak,Diksha<br>
Project Report : Jeet <br>
Team Lead : Vijay <br>
Co-Team Lead : Rahul<br>

# QA Team
QA - Parth/Shailesh<br>

# Project GifterGateway Task Allocation

| Team Member | Assigned Pages / Responsibilities | Email Template | No of Page |
|---|---|---|---|
| Vijay | Header, Footer, Terms, Privacy, Error,cookies ,All modal & Popup |  | 4 |
| Rahul | HomePage,fix home Motion and interaction,All modal & Popup |  | 1 |
| Dhiraj | GiftCard Individual, Sell GiftCard, Our Story,All modal & Popup | | 3 |
| Tirthak | Store, FAQ, All modal & Popup |  | 2 |
| Saakshi C | Cart, Checkout, Checkout Success/Failed, All modal & Popup. |  |  4 |
| Sakshi K | Dashboard, Contact,  All modal & Popup |  | 2 |
| Diksha | Login, Register, Reset, Forgot, All modal & Popup. | Email Template  | 4 |


## Common Project GifterGateway Responsibilities

- Link Optimization – Ensure all internal and external links work correctly.
- Responsive Design – Ensure all pages are fully responsive across desktop, tablet, and mobile devices.
- Cross-Browser Compatibility – Verify compatibility across major browsers.
- UI Consistency – Maintain consistent layouts, typography, colors, and spacing.
- Modal & Popup Functionality – Ensure all modals and popups work correctly.
- Navigation – Verify all navigation menus, buttons, and redirects.
- Testing & Bug Fixing – Test assigned pages and fix UI and functional issues.


# Email Template

Diksha: Invoice / Email Templates.

# Figma
figma copy-version:- https://www.figma.com/design/2ZxFN4ezWLk8MAQ0LgB3ZL/AD607---RD-GiftCards---GifterGateWay.Com--Copy-?t=klORU1BDuP5Tt8R9-0

live figma :- https://www.figma.com/design/JYjNhFioC90IkTDDXuuL4E/AD607---RD-GiftCards---GifterGateWay.Com?node-id=12509-13679&t=hQ26LyhYsAQFp0fG-0<br>

prototype figma:- https://ad607-giftergateway-site.netlify.app/

## Motion and interaction
Homepage:
1. Preloader: a dark field, a paper fill growing to the hero split while a count climbs to 100, then the panels clear and the nav drops in. About 3.4 seconds. Skipped by `?nopre` and reduced motion.
2. Hero: the rings of names turn slowly behind the split. The title reveals line by line.
3. Scroll dive: scrolling drives the view into the white disc at the centre of the rings.
4. Who section: a gift card travels down the page and docks among the tiles.
5. Benefits rail: a drag rail with pagination dots on mobile, whose last picture flies into the first why chapter.
6. Why chapters: N.01 to N.04 switch the chapter on hover on desktop and on tap on mobile.
7. Costs less: the three step flow animates in as it enters.
8. Closing: the Adidas card settles from a tilt over the title on scroll, with blurred cards behind.
9. Binary seams: dithered glyph strips that flicker where a section meets the next.
10. Leaving the homepage for another page uses the page change below; arriving on it keeps the preloader.

Every page:
11. Nav: fixed pill with a ticker under it (60 second loop) naming catalogue cards, the same ones whatever the nav currency. The current page shows as a filled chip. On mobile it is one bar with a full screen menu.
12. Ticket buttons: on hover the button opens like a ticket, the stub slides out, and the notches take the colour of the ground behind. The button box never changes size: a button with room opens inside itself, otherwise the plate reaches into free space beside it, so nothing around it moves and it never flickers at its edges. On touch, a tap shows the open state briefly.
13. Reveals: headings rise line by line and other content fades up in sequence as it enters, settling within about 1.5 seconds.
14. Images fade in once loaded. Every photo and the film move inside their frames as the page scrolls (parallax), with overscan larger than the travel; logos, icons and card art stay still. Gift card tiles lift on hover without moving the layout.
15. Page change: following a link to another page fades the page to warm white while the G mark fades in at the centre (0.35s), the mark holds (0.2s), then the next page fades in under it (0.45s). Same page links, new tab and modified clicks skip it; back and forward work.
16. Seams take their two colours from the sections they join, so they always meet them exactly.
17. Popups and the cookie tray fade in over an overlay. Focus is trapped inside and Escape closes them.
18. Order history: the pending receipt turns ready after a few seconds without moving the layout.

Our story:
19. The hero cards drift down past the dark statement at different depths (1.6 to 2.6) and the rings drift at 0.2.
20. The three vision words swap the description on hover, or on tap on mobile.

`prefers-reduced-motion` shows every page static, with all content visible.

## Console
`gg.version`, `gg.state()`, `gg.currency('EUR')`, `gg.consent()`, `gg.show(name)` (opens any popup or state, for example `gg.show('cookie-settings')`), `gg.signIn()`, `gg.signOut()`.

