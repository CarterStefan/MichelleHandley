# Placeholders

Every unknown fact on the site is marked two ways:

- a visible token in `[CAPITALS]` in the page, e.g. `[PRICE]`
- an HTML comment just before it, e.g. `<!-- PLACEHOLDER: lesson price -->`

Hidden ones (the domain, the form key, photos, structured data, `robots.txt`, `sitemap.xml`) have the comment or a `PLACEHOLDER` string only.

To find them all, search the project for `PLACEHOLDER` (comments) and for `[` followed by a capital letter (visible tokens). Before launch, both searches should find only this file. Line numbers are correct as of 3 December 2026; keep them up to date by hand when you edit a page.

When you replace a placeholder, delete both the comment and the bracketed token. For a photo, also delete the label `<p class="photo-note">` that names the shot. The shot numbers match `PHOTOGRAPHY.md` and the brand summary's shot list.

## Before launch: trust content

A parent or a nervous beginner decides whether to enquire on a few facts. These must be real on launch day. If one can't be confirmed in time, take it out as described rather than launch with a bracketed gap.

| Item | Where | If it isn't confirmed by launch |
|---|---|---|
| Lesson price and length | Home "Where, when and how much", lessons prices | Don't launch without it: it's the first thing people look for |
| Usual response time | Home and lessons enquiry intros, contact, thank-you | Delete the sentence that holds it |
| Safeguarding check (e.g. enhanced DBS) | Lessons question "Are you checked to work with children?", about "Safeguarding" | Delete that question and that row. Once it's confirmed, also add one line beside "Booking for someone under 18?" in both enquiry intros |
| Public liability insurance | About "Insurance" | Delete the row |
| At least one testimonial, with permission | Home and lessons, just before the form | Delete the whole testimonial section on that page |
| Youngest age taught | Lessons "Children and teens" card and questions | Delete the age from the card and that question |
| Photos of teaching (shots 1, 5 and 6) | See PHOTOGRAPHY.md | The empty frames can stay until the shoot, by the owner's choice (December 2026) |

## What Michelle needs to supply

| Item | Where it appears |
|---|---|
| Phone number | Footer (every page), home and lessons enquiry intros, contact details, structured data |
| Email address | Footer (every page), enquiry intros, form "didn't send" messages, contact details, thank-you, privacy |
| Instagram and Facebook links, Instagram handle | Footer (every page), contact details, thank-you, structured data |
| Live domain | `<head>` of every indexed page, form redirects, `sitemap.xml`, `robots.txt`, structured data |
| Web3Forms access key | The enquiry forms on home, lessons and contact |
| Prices, lesson lengths, days and times | Home "How lessons work", lessons prices and "In person or online" |
| Cancellation notice and terms, and whether there's a block booking | Lessons prices |
| How and when students pay | Lessons questions |
| Where in-person lessons happen: the studio, which part of Stafford, and parking, step-free access and where parents can wait | Lessons "In person or online" |
| Ages taught and exam boards | Lessons cards and questions |
| Safeguarding check (e.g. enhanced DBS) and whether parents can sit in | Lessons questions, about credentials |
| Whether there are student concerts or showcases, and whether taking part is optional | Lessons questions |
| One or two lines about her performing and teaching | Home "Meet Michelle" |
| Her story, training, experience, why she teaches, insurance and a few personal details | About |
| Real testimonials, with permission and how to credit them (about 15 to 25 words) | Home, lessons |
| Usual response time | Home and lessons enquiry intros, contact, thank-you |
| Photos (see PHOTOGRAPHY.md) | Home (the band of capsules), about (the row of capsules), lessons "In person or online", about "A few things about me" |
| Privacy notice details: email and hosting providers, retention periods, date | Privacy |

## By page

### index.html (home)

| Line | Visible token | What's needed |
|---|---|---|
| 8 | | Domain: replace every `https://michellehandley.example` in the project |
| 57 | `[PHONE]` in the structured data | Phone number |
| 67–68 | `PLACEHOLDER-HANDLE`, `PLACEHOLDER-PAGE` in the structured data | Instagram and Facebook URLs |
| 179 | `[DAYS AND TIMES]` | Days and times lessons are available |
| 183 | `[PRICE]` for `[LESSON LENGTH]` | Lesson price and length |
| 211 | `[ONE OR TWO LINES ABOUT YOUR PERFORMING AND TEACHING.]` | Michelle's own words |
| 225–247, 258–260, 271–283 | Nine placeholder capsules and their labels, in the band under "Meet Michelle" | Photos: shots 1, 5 and 3 (medium capsules) and 4, 9, 7, 8, 6 and 10 (small capsules), all 5:9 |
| 291–294 | The bracketed quote and `[NAME]` | A real testimonial, with permission |
| 309 | `[RESPONSE TIME]` | Usual response time, in the enquiry intro |
| 312–313 | `[PHONE]`, `[EMAIL]` | Enquiry intro; make them `tel:` and `mailto:` links |
| 317 | | Web3Forms access key (replace `YOUR_WEB3FORMS_ACCESS_KEY`) |
| 321 | | Domain, in the form's redirect to the thank-you page |
| 351 | `[EMAIL]` | In the "didn't send" message |
| 386–387, 394, 396 | `[PHONE]`, `[EMAIL]` | Footer, Instagram and Facebook URLs |

### lessons.html

| Line | Visible token | What's needed |
|---|---|---|
| 8 | | Domain |
| 112 | `[AGE]` | Youngest age taught, on the "Children and teens" card |
| 124 | `[EXAM BOARDS]` | Exam boards |
| 136 | `[LESSON LENGTH]`, `[DAYS AND TIMES]` | Lesson length or lengths; days and times lessons are available |
| 142 | `[STUDIO DESCRIPTION]`, `[AREA OF STAFFORD]`, `[WHERE TO PARK, …]` | Where in-person lessons happen and which part of Stafford (not the full address); parking, step-free access and where parents can wait, or delete that last token |
| 146 | `[WHAT YOU SEND AFTER EACH LESSON, …]` | Anything sent after online lessons, or delete |
| 151–153 | Placeholder image and the label "Shot 8" | Photo of the online set-up (4:5 arch, shot 8) |
| 165 | `[ONE LINE ABOUT YOUR PRICES, …]` | A line about pricing |
| 172 | `[PRICE]` for `[LESSON LENGTH]` | First lesson |
| 177 | `[PRICE]` for `[LESSON LENGTH]` | Single lessons |
| 180–183 | `[BLOCK BOOKING, IF YOU OFFER ONE]`, `[HOW MANY LESSONS, AND ANY DISCOUNT]`, `[PRICE]` | A block booking, or delete the row |
| 187 | `[NUMBER]`, `[WHAT HAPPENS WITH LATER CANCELLATIONS]` | Cancellation notice and terms |
| 197–200 | The bracketed quote, `[NAME]`, `[WHO THEY ARE, …]` | A real testimonial (a different one from the home page) |
| 250 | `[AGE]` | Youngest age taught |
| 268 | `[HOW AND WHEN TO PAY]` | How and when students pay |
| 274 | `[EXAM BOARDS]` | Exam boards |
| 280 | `[YOUR SAFEGUARDING CHECK, …]` | Safeguarding answer. Only say yes once it's confirmed |
| 292 | `[WHETHER THERE ARE STUDENT CONCERTS OR SHOWCASES, …]` | Whether there are concerts or showcases, and whether taking part is up to the student |
| 309 | `[RESPONSE TIME]` | Usual response time, in the enquiry intro |
| 312–313 | `[PHONE]`, `[EMAIL]` | Enquiry intro |
| 317, 321 | | Web3Forms access key; domain in the redirect |
| 351 | `[EMAIL]` | In the "didn't send" message |
| 386–387, 394, 396 | `[PHONE]`, `[EMAIL]` | Footer, Instagram and Facebook URLs |

### about.html

| Line | Visible token | What's needed |
|---|---|---|
| 8 | | Domain |
| 106–107 | `[YOUR STORY, IN YOUR OWN WORDS: HOW YOU STARTED SINGING]` | Michelle's story |
| 108 | `[TRAINING]`, `[NUMBER]`, `[VENUES, SHOWS OR BANDS]` | Training, years performing, where |
| 109–110 | `[A PERFORMING MOMENT THAT STAYED WITH YOU]` | A moment from performing |
| 111–112 | `[WHY YOU TEACH, IN YOUR OWN WORDS]` | Why she teaches, in her own words |
| 116–118, 128–130, 140–142, 145–147 | Four placeholder capsules and their labels, in the row under "My story" | Photos: shots 4, 5, 10 and 3 (5:9 capsule) |
| 160–187 | Four credentials, from `[QUALIFICATION AND WHERE YOU TRAINED]` to `[PUBLIC LIABILITY INSURANCE]` (Performing is filled in) | Real qualifications and experience; delete any that don't apply. A Weddings row can come back with the weddings page |
| 201–206 | Three personal details and `[HOBBY]` | In Michelle's own words |
| 210–212 | Placeholder image and the label "Shot 9" | Detail photo (3:2 arch, shot 9) |
| 260–261, 268, 270 | `[PHONE]`, `[EMAIL]` | Footer, Instagram and Facebook URLs |

### contact.html

| Line | Visible token | What's needed |
|---|---|---|
| 8 | | Domain |
| 79 | `[RESPONSE TIME]` | Usual response time |
| 95, 99, 103 | `[EMAIL]`, `[PHONE]`, `[@HANDLE]` | Contact details on the gold block; make them links |
| 122, 126 | | Web3Forms access key; domain in the redirect |
| 157 | `[EMAIL]` | In the "didn't send" message |
| 192–193, 200, 202 | `[PHONE]`, `[EMAIL]` | Footer, Instagram and Facebook URLs |

### privacy.html

| Line | Visible token | What's needed |
|---|---|---|
| 8 | | Domain |
| 80 | `[DATE]` | Date the notice was last updated |
| 89–94 | `[PRIVACY NOTICE TO COME: …]` | Check the whole template against ICO guidance, then delete this line |
| 99 | `[EMAIL]` | Contact for privacy questions |
| 128 | `[EMAIL PROVIDER]` | Email provider |
| 129 | `[HOSTING PROVIDER]` | Hosting provider (probably GitHub Pages) |
| 137 | `[UPDATE THIS IF ANALYTICS ARE ADDED]` | Only if analytics are added |
| 144 | `[PERIOD]` twice | How long enquiries and booking records are kept |
| 192–193, 200, 202 | `[PHONE]`, `[EMAIL]` | Footer, Instagram and Facebook URLs |

### thank-you.html and 404.html

| File | Line | Visible token | What's needed |
|---|---|---|---|
| thank-you.html | 77 | `[RESPONSE TIME]` | Usual response time |
| thank-you.html | 78 | `[EMAIL]`, Instagram link | Email address and Instagram URL |
| thank-you.html | 125–126, 133, 135 | `[PHONE]`, `[EMAIL]` | Footer, Instagram and Facebook URLs |
| 404.html | 121–122, 129, 131 | `[PHONE]`, `[EMAIL]` | Footer, Instagram and Facebook URLs |

### Other files

| File | Line | What's needed |
|---|---|---|
| sitemap.xml | 2 | Domain in every `<loc>` |
| robots.txt | 1 | Domain in the sitemap URL |
