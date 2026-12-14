BYDY Locksmiths: one-page website
=================================

index.html is the whole website. The styling, scripts, logo and privacy policy are inside it, so it works on its own.
Right-click the ZIP, choose Extract All, then open index.html.

Other files (optional but recommended): og-image.png (preview image when the link is shared), robots.txt, sitemap.xml.

PUT IT ONLINE (GitHub Pages)
1. github.com > New repository > Public. 2. Upload everything in this folder. 3. Settings > Pages > Deploy from a branch > main > /root > Save.

PHOTOGRAPHS (not included: no licensed photos were supplied)
Each photo slot shows a navy panel until you add a photo. To add one:
1. Make a folder called photos next to index.html (and photos/services inside it).
2. Save WebP images there: photos/hero.webp, photos/about.webp, photos/services/<service-name>.webp
   (service names are the card ids in index.html, for example svc-key-cutting means photos/services/key-cutting.webp).
3. In index.html find window.BYDY_PHOTOS = []; and list the names, for example:
   window.BYDY_PHOTOS = ["hero", "services/key-cutting"];

CONTACT FORM
A static page cannot send email by itself. Until you connect a form service (Formspree or Web3Forms), the form tells visitors
the message has NOT been sent and shows the phone number. To connect: create a free account, copy its form URL, and paste it
into data-endpoint="" on the <form id="enquiry-form"> line in index.html. Web3Forms also needs a hidden access_key field.

REVIEWS
No reviews were supplied, so none are shown. The section links to your Google Business Profile.
