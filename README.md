# MentorLink website

Static multi-page website for **MentorLink** (Business Advisory & Consulting), founded by Thabo Joy Masiye. Tagline: *Build. Position. Grow.* Hosted on Hostinger at mentorlinkadvisory.com, which deploys automatically from `main`.

## Pages
| File | Section | Status |
|---|---|---|
| `index.html` | Home | Client content |
| `about.html` | About Us | Client content |
| `founder.html` | Founder's professional profile | Client content |
| `services.html` | Our Services | Client content |
| `work.html` | Our Work | Client content (transformation stories held for approval) |
| `speaking.html` | Speaking & Training | Client content + speaking enquiry form |
| `insights.html` | Insights & Resources | Client intro (launch article held for approval) |
| `contact.html` | Contact Us & Partnerships | Client content + enquiry form |
| `booking.html` | Book a Session | Request form, or live calendar once a link is set |

Shared styles live in `assets/css/style.css`, behaviour in `assets/js/main.js`, images in `assets/img/`.

## Forms
Both forms post to Formspree. Replace `YOUR_FORM_ID` in `contact.html` and `speaking.html` with the form ID; the same ID works for both, and the email subject tells them apart. Until then the forms show the business email and phone instead of sending. Links can preselect an option with `?type=`, `?service=` (contact) or `?format=` (speaking), matching the `data-key` values.

## Booking page
Put the Formspree ID in `booking.html`, or paste a calendar embed link into `data-booking-url` to replace the request form with live booking. Styles and behaviour are in `assets/css/booking.css` and `assets/js/booking.js`.

The "Book on WhatsApp" button is hidden until `data-whatsapp` in `booking.html` holds the number Thabo confirms.

## Still to do
- Test real delivery of both forms once the Formspree ID is in.
- Publish the transformation stories, launch article and bootcamp entry once Thabo approves them.
- Add approved privacy and terms links and verified social links to the footer (search for `SOCIAL`).
- Replace the portrait and add project photos when supplied.
