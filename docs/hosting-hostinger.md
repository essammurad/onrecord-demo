# Host on Hostinger

Best when you want your own domain, your own security headers and an optional password.

1. In hPanel, choose the domain or a subdomain such as `demo.example.ca`.
2. Turn on SSL and **Force HTTPS**.
3. Open **File Manager**. Upload everything from this folder into `public_html/`. Include the hidden `.htaccess` files (the one in the main folder and the one inside `app/`).
4. Open the address. The home page loads. Tap **Open the demo**.
5. Optional second lock: hPanel, **Directory privacy**, password protect the folder. Visitors then need that password.

## What the .htaccess files do
- Force HTTPS and turn off directory listing.
- Block framing and set strict browser protections.
- In `app/`, allow only the app's own scripts.

## Updating
Upload the new files over the old ones. Visitors get the new version on reload.

## Real records
Hosting here delivers the app only. Do not put real student records in the demo. Use the School Server edition for real records.
