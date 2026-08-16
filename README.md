# EVOLV — GitHub Pages Static Version

This project has been converted from PHP to static HTML for GitHub Pages.

## Pages
- `index.html` — Home
- `book-a-call.html` — Book a Call
- `privacy-policy.html` — Privacy Policy
- `terms-of-service.html` — Terms of Service
- `cookie-policy.html` — Cookie Policy

## Deploy to GitHub Pages
1. Upload the contents of this folder to your GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select your `main` branch and `/ (root)`.
5. Save and wait for GitHub Pages to deploy.
6. Open the generated Pages URL.

## Important
The PHP includes (`header.php`, `footer.php`, etc.) and `.htaccess` are no longer required because all pages are now standalone HTML files.

The booking page still uses the external Cal.com embed, so that booking functionality requires an internet connection.

If you use a custom domain, update the canonical URL in the HTML `<head>` if needed.
