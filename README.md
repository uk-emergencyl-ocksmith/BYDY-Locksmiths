# BYDY Locksmiths website

A fast, static website for BYDY Locksmiths, 430 Stratford Road, Birmingham B11 4AD. Plain HTML, CSS and
JavaScript: no build step, no frameworks, no tracking. It works on any web host and on GitHub Pages.

```
index.html            the homepage (all sections)
privacy-policy.html   privacy policy
css/styles.css        all styling (colours are variables at the top)
js/main.js            menu, service filter, form, click-to-load map
js/photos.js          list of photographs that exist (written by the image tool)
images/               logo, favicon, social-sharing image, photos
tools/                optimise_images.py (turns your photos into web-ready WebP)
docs/IMAGE-GUIDE.md   exactly which photo goes with which file name
robots.txt, sitemap.xml, .nojekyll
```

## Two things you need to do before launch

### 1. Add your photographs

I could not source real, properly licensed locksmith photographs in this build, and the site deliberately
does not use fake or unrelated stock images. Until you add photos, each image slot shows a clean navy panel
with an icon, so the layout is complete but there are no photographs yet.

The site is ready for 27 photos: a hero image, an About image and one for each of the 25 services.
`docs/IMAGE-GUIDE.md` lists every file name and what each photo should show.

1. Put your photos in `photos-source/` (hero.jpg, about.jpg, services/&lt;name&gt;.jpg).
2. Run `python3 tools/optimise_images.py` (needs Python 3 and `pip install pillow`).
3. Upload the site again. Photos appear automatically, with alt text, lazy loading and correct sizing.

### 2. Make the contact form work

A static website cannot send email by itself, and I have not made a fake form. Right now, if someone submits the
form, it tells them the message has **not** been sent and shows your phone number. It only shows the
success message when a real form service accepts the enquiry.

To switch it on (about five minutes):

1. Create a free account with a form service such as [Formspree](https://formspree.io) or
   [Web3Forms](https://web3forms.com), and tell it which email address should receive enquiries.
2. The service gives you a form address (an "endpoint" URL).
3. In `index.html`, find `<form id="enquiry-form" ... data-endpoint="">` and put that URL between the quotes.
4. Web3Forms also needs an access key: add `<input type="hidden" name="access_key" value="YOUR_KEY">` inside the form.
5. Upload, then send yourself a test enquiry.

The form checks name, phone and message, blocks simple bots with a hidden field, and shows a clear confirmation
or error message. I do not have an email address for BYDY, so that is the one thing I need from you to finish this.
If you ever get a verified WhatsApp number, a WhatsApp button can be added next to the Call button; none is included
because none was supplied.

## Put it live on GitHub Pages

1. Create a free account at github.com and click **New repository**. Name it (for example `bydy-locksmiths`),
   make it **Public**, and create it.
2. Click **uploading an existing file**, drag in everything from this folder (including the `css`, `js`,
   `images` folders and the hidden `.nojekyll` file), and click **Commit changes**.
3. Go to **Settings, then Pages**. Under **Build and deployment** choose **Deploy from a branch**, pick
   **main** and **/ (root)**, then **Save**.
4. After a minute or two the site is live at `https://YOUR-USERNAME.github.io/bydy-locksmiths/`.

To use your own domain, add it under **Settings, then Pages, then Custom domain**, and point the domain's DNS at
GitHub as shown on that page. Any normal web host also works: upload the folder contents to the site's root.

## Domain and Google settings

- The canonical address, Open Graph tags, sitemap and structured data use the website you gave me,
  `https://fastlocksmithsuk.store/`. If the site lives at a different address (for example a github.io address while
  you test), search-and-replace `https://fastlocksmithsuk.store/` with the real one in `index.html`,
  `privacy-policy.html` and `sitemap.xml`, and in `robots.txt`.
- After launch, add the site to Google Search Console, submit `sitemap.xml`, and use URL inspection to request indexing.
- Make sure the Google Business Profile shows exactly the same name, address and phone number as this site.
- The structured data (a `Locksmith` record) contains only what you supplied: name, address, phone, 24-hour opening,
  Birmingham as the area served and the Google Maps link. There are no ratings, reviews or extra service areas.

## Reviews

No reviews were supplied, so the site does not show any. The Customer Reviews section explains that and links to
your Google Business Profile with the "View Our Google Reviews" button. To add genuine reviews later, follow the
comment in `index.html` inside the `#reviews` section.

## Editing

Phone number, address and hours appear in the page text, the footer and the structured data near the top of
`index.html`. If they change, update them in all places (search for `0121 400 0471` and `430 Stratford Road`).
Service wording is in the service cards in `index.html`; each card's `data-alt` is the photo's alt text.

## Notes on privacy

The site sets no cookies and has no analytics or advertising. The Google map only loads when a visitor clicks
**Show map**, so Google cannot set cookies just from someone viewing the page. If you add analytics or advertising later,
update the privacy policy and add a cookie consent banner. Please have the privacy policy checked by a professional;
it is a sensible UK draft, not legal advice.
