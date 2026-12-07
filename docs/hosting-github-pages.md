# Host on GitHub Pages

Free. Good for a public demo. Needs a **public** repository.

1. Create a new public repository, for example `onrecord-demo`.
2. Upload the contents of this folder to the `main` branch. Keep the file `.nojekyll`.
3. Open **Settings, Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**. Pick `main` and the `/ (root)` folder. Save.
5. Wait about one minute. The address is `https://<account>.github.io/<repository>/`.
6. Optional: under **Custom domain** enter a name such as `demo.example.ca`. At your domain host add a CNAME record pointing to `<account>.github.io`. Tick **Enforce HTTPS**.

## Updating
Replace the files and commit. The site refreshes in about a minute.

## Limits
GitHub Pages cannot set security headers. The app protects itself with a policy inside the page. For the strongest headers use Hostinger (next page).
