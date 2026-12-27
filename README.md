# Yousef Eissa portfolio

**Run:** open `index.html` in a browser.

**Edit** `data.js`:
- Contacts: `profile`. Empty values stay hidden.
- Experience, projects, services, skills: add or edit entries in the matching list.
- CV: add the PDF (e.g. `cv.pdf`) and set `cvUrl: "./cv.pdf"`.
- Form: set `formEndpoint` (e.g. Formspree).

The About text and certifications line are in `index.html`. Project photos: put a licensed image beside `index.html` and add `image: "name.jpg"` to the project in `data.js`. It is labelled "Representative image", so remove that label in `main.js` for your own site photos.

**Deploy:** push these files to a GitHub repository, then Settings → Pages → Deploy from a branch → `main`, root.

**Custom domain:** enter it under Settings → Pages → Custom domain, add the DNS records GitHub lists, and enable HTTPS.

**Before going live**
- Replace the career placeholders and review the About draft.
- Confirm your personal role and the scope of each project.
- Get permission before naming any hotel brand or publishing site photos.
- Add certifications and tools only once verified.
- After the domain is chosen, add canonical URL, social image, `robots.txt` and `sitemap.xml`.
