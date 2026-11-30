# Shaada AI Agency

Static website for Shaada AI Agency, hosted for free on GitHub Pages at https://shaadaai.com.

## Structure
- `index.html`: home page (services, process, work, about, inquiry form)
- `thank-you/`: page shown after an inquiry is sent
- `404.html`: not-found page
- `assets/style.css`, `assets/site.js`: styles, mobile menu and form handling
- `images/`: photos
- `CNAME`: custom domain for GitHub Pages

## Inquiry form
The form posts to [Web3Forms](https://web3forms.com), which emails each inquiry. The public access key is the `access_key` hidden input in `index.html`.

## Editing
Edit the HTML directly, then commit and push to `main`; GitHub Pages republishes within a minute.
