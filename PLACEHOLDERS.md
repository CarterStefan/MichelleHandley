# Placeholders

Every unknown fact on the site is marked two ways:

- a visible token in `[CAPITALS]` in the page, e.g. `[PRICE]`
- an HTML comment just before it, e.g. `<!-- PLACEHOLDER: lesson price -->`

Hidden ones (the domain, the form key, photos, structured data, `robots.txt`, `sitemap.xml`) have the comment or a `PLACEHOLDER` string only.

To find them all, search the project for `PLACEHOLDER` (comments) and for `[` followed by a capital letter (visible tokens). Before launch, both searches should find only this file. Line numbers are correct as of 4 December 2026; keep them up to date by hand when you edit a page.

**Sample content (December 2026).** So the site can be previewed as it will look, every visible token now holds a made-up sample value instead of its `[CAPITALS]` token (prices, times, the studio, exam boards, qualifications, the story, both testimonials, the phone number `07700 900123`, which is in Ofcom's range kept for drama, and `hello@michellehandley.co.uk`). None of it is real. Each sample still has its `PLACEHOLDER` comment just before it, so searching for `PLACEHOLDER` finds them all; the `[` search no longer does. The tables below still name the token each sample replaced. Before launch, swap every sample for Michelle's real answer or delete it as described, and don't publish the samples: the testimonials in particular are invented.

When you replace a placeholder, delete both the comment and the bracketed token (or the sample). For a photo, also delete the label `<p class="photo-note">` that names the shot. The shot numbers match `PHOTOGRAPHY.md` and the brand summary's shot list.

## Before launch: trust content

A parent or a nervous beginner decides whether to enquire on a few facts. These must be real on launch day. If one can't be confirmed in time, take it out as described rather than launch with a bracketed gap.

| Item | Where | If it isn't confirmed by launch |
|---|---|---|
| Lesson price and length | Home "Where, when and how much", the prices page (the hero and the list) | Don't launch without it: it's the first thing people look for |
| Usual response time | Home and lessons enquiry intros, contact, thank-you | Delete the sentence that holds it |
| Safeguarding check (e.g. enhanced DBS) | Lessons question "Are you checked to work with children?", about "Safeguarding" | Delete that question and that row, and change the line under about's "The serious bit" (line 162), which mentions checks. Once it's confirmed, also add one line beside "Booking for someone under 18?" in both enquiry intros |
| Public liability insurance | About "Insurance" | Delete the row |
| At least one testimonial, with permission | Home and lessons, just before the form | Delete the whole testimonial section on that page |
| Youngest age taught | Lessons "Children and teens" card and questions | Delete the age from the card and that question |
| Photos of teaching (shots 1, 5 and 6) | See PHOTOGRAPHY.md | The empty frames can stay until the shoot, by the owner's choice (December 2026) |

## What Michelle needs to supply

| Item | Where it appears |
|---|---|
| Phone number | Footer (every page), home and lessons enquiry intros, the contact page's hero, structured data |
| Email address | Footer (every page), enquiry intros, form "didn't send" messages, the contact page's hero, thank-you, privacy |
| Instagram and Facebook links, Instagram handle | Footer (every page), the contact page's hero, thank-you, structured data |
| Live domain | `<head>` of every indexed page, form redirects, `sitemap.xml`, `robots.txt`, structured data |
| Web3Forms access key | The enquiry forms on home, lessons and contact |
| Prices, lesson lengths, days and times | Home "How lessons work", the prices page, lessons "In person or online" |
| Cancellation notice and terms, and whether there's a block booking | Prices page |
| How and when students pay | Prices page "The practical bits" |
| Where in-person lessons happen: the studio, which part of Stafford, and parking, step-free access and where parents can wait | Lessons "In person or online" |
| Ages taught and exam boards | Lessons cards and questions |
| Safeguarding check (e.g. enhanced DBS) and whether parents can sit in | Lessons questions, about credentials |
| Whether there are student concerts or showcases, and whether taking part is optional | Lessons questions |
| One or two lines about her performing and teaching | Home "Meet Michelle" |
| Her story, training, experience, why she teaches, insurance and a few personal details | About |
| Real testimonials, with permission and how to credit them (about 15 to 25 words) | Home, lessons |
| Usual response time | Home and lessons enquiry intros, contact, thank-you |
| Photos (see PHOTOGRAPHY.md) | Home (the band of capsules), about (the row of capsules), lessons "In person or online" (one in each card), about "Me, off stage" |
| Privacy notice details: email and hosting providers, retention periods, date | Privacy |

## Draft lines in Michelle's voice (December 2026)

A copy pass made the site louder and more playful, so a nervous beginner meets the person as well as the performer. Most of it is ordinary site copy (headlines such as "The serious bit", "Me, off stage", "I'd love to hear you sing" and the 404's "This page missed its cue"). The lines below go further: they say something about Michelle herself, so each has a `PLACEHOLDER` comment. Michelle should approve each one, rewrite it in her own words, or delete it.

| File | Line | Draft | What to check |
|---|---|---|---|
| index.html | 215 | "On stage I've been Eva Perón, a singing nun and an airline captain. In the car I'm still belting out Wicked. Lessons get a bit of both: proper technique, and room to be loud." | The roles are hers. The Wicked line comes from about's sample details, so it goes if that one does |
| about.html | 81 | "My favourite moment is someone who swore they couldn't sing hearing what their voice can do." | That it's true for her |
| about.html | 107 | The headline "From the back seat to the stage" | It follows the sample story (singing along in the back of the car). Change it to match her real story |
| lessons.html | 266 | "I still get butterflies in the wings before a show, so I know the feeling." | Keep only if it's true for her |
| thank-you.html | 79 | "Until then, sing in the shower. It counts as practice." | That she'd say it |

## By page

### index.html (home)

| Line | Visible token | What's needed |
|---|---|---|
| 8 | | Domain: replace every `https://michellehandley.example` in the project |
| 57 | `[PHONE]` in the structured data | Phone number |
| 67–68 | `PLACEHOLDER-HANDLE`, `PLACEHOLDER-PAGE` in the structured data | Instagram and Facebook URLs |
| 175–176 | `[PRICE]` for `[LESSON LENGTH]` | Lesson price and length |
| 185 | `[DAYS AND TIMES]` | Days and times lessons are available |
| 215 | `[ONE OR TWO LINES ABOUT YOUR PERFORMING AND TEACHING.]` | Michelle's own words. A draft in her voice is there now (see Draft lines in Michelle's voice) |
| 229–251, 262–264, 275–287 | Nine placeholder capsules and their labels, in the band under "Meet Michelle" | Photos: shots 1, 5 and 3 (medium capsules) and 4, 9, 7, 8, 6 and 10 (small capsules), all 5:9 |
| 295–298 | The bracketed quote and `[NAME]` | A real testimonial, with permission |
| 313 | `[RESPONSE TIME]` | Usual response time, in the enquiry intro |
| 316–317 | `[PHONE]`, `[EMAIL]` | Enquiry intro; make them `tel:` and `mailto:` links |
| 321 | | Web3Forms access key (replace `YOUR_WEB3FORMS_ACCESS_KEY`) |
| 325 | | Domain, in the form's redirect to the thank-you page |
| 353 | `[EMAIL]` | In the "didn't send" message |
| 388–389, 396, 398 | `[PHONE]`, `[EMAIL]` | Footer, Instagram and Facebook URLs |

### lessons.html

| Line | Visible token | What's needed |
|---|---|---|
| 8 | | Domain |
| 117 | `[AGE]` | Youngest age taught, on the "Children and teens" card |
| 129 | `[EXAM BOARDS]` | Exam boards |
| 142 | `[LESSON LENGTH]`, `[DAYS AND TIMES]` | Lesson length or lengths; days and times lessons are available |
| 150 | `[STUDIO DESCRIPTION]`, `[AREA OF STAFFORD]`, `[WHERE TO PARK, …]` | Where in-person lessons happen and which part of Stafford (not the full address); parking, step-free access and where parents can wait, or delete that last token |
| 153–155 | Placeholder image and the label "Shot 7", in the "In person" card | Photo of the lesson room (5:9 capsule, shot 7) |
| 162 | `[WHAT YOU SEND AFTER EACH LESSON, …]` | Anything sent after online lessons, or delete |
| 165–167 | Placeholder image and the label "Shot 8", in the "Online" card | Photo of the online set-up (5:9 capsule, shot 8) |
| 177–179 | The bracketed quote, `[NAME]`, `[WHO THEY ARE, …]` | A real testimonial (a different one from the home page) |
| 236 | `[AGE]` | Youngest age taught |
| 254 | `[EXAM BOARDS]` | Exam boards |
| 260 | `[YOUR SAFEGUARDING CHECK, …]` | Safeguarding answer. Only say yes once it's confirmed |
| 266 | (a draft line) | See Draft lines in Michelle's voice |
| 272 | `[WHETHER THERE ARE STUDENT CONCERTS OR SHOWCASES, …]` | Whether there are concerts or showcases, and whether taking part is up to the student |
| 289 | `[RESPONSE TIME]` | Usual response time, in the enquiry intro |
| 292–293 | `[PHONE]`, `[EMAIL]` | Enquiry intro |
| 297, 301 | | Web3Forms access key; domain in the redirect |
| 329 | `[EMAIL]` | In the "didn't send" message |
| 364–365, 372, 374 | `[PHONE]`, `[EMAIL]` | Footer, Instagram and Facebook URLs |

### prices.html

| Line | Visible token | What's needed |
|---|---|---|
| 8 | | Domain |
| 86 | `[PRICE]` | First lesson price, in the hero card (the same as line 113) |
| 103 | `[ONE LINE ABOUT YOUR PRICES, …]` | A line about pricing |
| 113 | `[PRICE]` for `[LESSON LENGTH]` | First lesson card |
| 127 | `[PRICE]` for `[LESSON LENGTH]` | Single lessons card |
| 132 | `[ANYTHING ELSE INCLUDED, …]` | Anything else a lesson includes, or delete the line |
| 137–146 | `[BLOCK BOOKING, IF YOU OFFER ONE]`, `[HOW MANY LESSONS, AND ANY DISCOUNT]`, `[PRICE]` for `[NUMBER]` lessons, "Works out at `[PRICE]` a lesson", `[WHAT A BLOCK ADDS, …]` | A block booking, or delete the whole card |
| 165 | `[HOW AND WHEN TO PAY]` | How and when students pay |
| 169 | `[NUMBER]`, `[WHAT HAPPENS WITH LATER CANCELLATIONS]` | Cancellation notice and terms |
| 211–212, 219, 221 | `[PHONE]`, `[EMAIL]` | Footer, Instagram and Facebook URLs |

### about.html

| Line | Visible token | What's needed |
|---|---|---|
| 8 | | Domain |
| 110–111 | `[YOUR STORY, IN YOUR OWN WORDS: HOW YOU STARTED SINGING]` | Michelle's story |
| 112 | `[TRAINING]`, `[NUMBER]`, `[VENUES, SHOWS OR BANDS]` | Training, years performing, where |
| 113–114 | `[A PERFORMING MOMENT THAT STAYED WITH YOU]` | A moment from performing |
| 115–116 | `[WHY YOU TEACH, IN YOUR OWN WORDS]` | Why she teaches, in her own words |
| 120–122, 132–134, 144–146, 149–151 | Four placeholder capsules and their labels, in the row under the story | Photos: shots 4, 5, 10 and 3 (5:9 capsule) |
| 165–192 | Four credentials, from `[QUALIFICATION AND WHERE YOU TRAINED]` to `[PUBLIC LIABILITY INSURANCE]` (Performing is filled in) | Real qualifications and experience; delete any that don't apply. A Weddings row can come back with the weddings page |
| 206–211 | Three personal details and `[HOBBY]` | In Michelle's own words |
| 215–217 | Placeholder image and the label "Shot 9" | Detail photo (5:9 capsule, shot 9) |
| 265–266, 273, 275 | `[PHONE]`, `[EMAIL]` | Footer, Instagram and Facebook URLs |

### contact.html

| Line | Visible token | What's needed |
|---|---|---|
| 8 | | Domain |
| 81 | `[RESPONSE TIME]` | Usual response time |
| 85, 89 | | Web3Forms access key; domain in the redirect |
| 118 | `[EMAIL]` | In the "didn't send" message |
| 127, 131, 135 | `[EMAIL]`, `[PHONE]`, `[@HANDLE]` | Contact details in the hero card, beside the form; make them links |
| 177–178, 185, 187 | `[PHONE]`, `[EMAIL]` | Footer, Instagram and Facebook URLs |

### privacy.html

| Line | Visible token | What's needed |
|---|---|---|
| 8 | | Domain |
| 84 | `[DATE]` | Date the notice was last updated, in the hero card |
| 94–95 | (comment only; the visible warning was removed with the samples) | Check the whole template against ICO guidance |
| 103 | `[EMAIL]` | Contact for privacy questions |
| 132 | `[EMAIL PROVIDER]` | Email provider |
| 133 | `[HOSTING PROVIDER]` | Hosting provider (probably GitHub Pages) |
| 141 | (comment only) | Only if analytics are added |
| 148 | `[PERIOD]` twice | How long enquiries and booking records are kept |
| 196–197, 204, 206 | `[PHONE]`, `[EMAIL]` | Footer, Instagram and Facebook URLs |

### thank-you.html and 404.html

| File | Line | Visible token | What's needed |
|---|---|---|---|
| thank-you.html | 79 | `[RESPONSE TIME]` | Usual response time |
| thank-you.html | 80 | `[EMAIL]`, Instagram link | Email address and Instagram URL |
| thank-you.html | 131–132, 139, 141 | `[PHONE]`, `[EMAIL]` | Footer, Instagram and Facebook URLs |
| 404.html | 126–127, 134, 136 | `[PHONE]`, `[EMAIL]` | Footer, Instagram and Facebook URLs |

### Other files

| File | Line | What's needed |
|---|---|---|
| sitemap.xml | 2 | Domain in every `<loc>` |
| robots.txt | 1 | Domain in the sitemap URL |
