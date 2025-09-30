
# EZTechMovie — Google OAuth + Checkout (React)

This app demonstrates:
- **Google OAuth login** (users must sign in before accessing the app)
- **Protected routes** (`/`, `/cart`, `/checkout`) with redirect to `/login` if unauthenticated
- **Cart** with add/update/remove and total (sample items on Home)
- **Checkout** page that enforces card format `1234 5678 9012 3456`, optional Luhn validation, and saves a **masked** card to `localStorage`
- Simple, clean CSS

## Setup
1) Create a Google OAuth Web client in Google Cloud Console and copy the **Client ID**.
2) Replace `<YOUR_GOOGLE_CLIENT_ID>` in `src/index.js`.
3) Install and run:

```bash
npm install
npm start
```

The app runs at http://localhost:3000

## Notes
- For assignment purposes, we store a **masked** PAN (e.g., `**** **** **** 4242`) in `localStorage`. In real applications, never store raw card numbers; use a PCI-compliant payment provider and tokenization.
