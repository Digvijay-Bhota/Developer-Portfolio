# Digvijay Bhota | Developer Portfolio

**Live site:** https://digvijay-dev-portfolio.netlify.app

![Home page of the portfolio](docs/screenshot.webp)

My portfolio, with a case study for each featured project: AI News Intelligence, TypeFlow and Chanshal Camping & Trekking.

## What's in it

- React 18 single-page app with React Router: home, case-study pages and a 404 page
- Layouts for phones, tablets and desktops
- Command palette (Ctrl K, or ⌘K on Mac)
- Contact form that sends email through EmailJS
- Canvas particle background and custom cursor
- Plain CSS with custom properties, no UI framework

## Tech stack

| Part | Tool |
| --- | --- |
| UI | React 18, React Router 6 |
| Build | Create React App (react-scripts 5) |
| Styling | CSS |
| Email | EmailJS |
| Hosting | Netlify, deployed from `main` |

## Run it locally

You need Node.js 18 or newer.

```bash
git clone https://github.com/Digvijay-Bhota/Developer-Portfolio.git
cd Developer-Portfolio
npm ci
npm start
```

The app opens at http://localhost:3000.

For a production build, run `npm run build`. The output is in `build/`.

## Contact form setup

The form needs three values from your EmailJS account. Put them in a `.env` file in the project root (it is ignored by Git), or add them as environment variables in Netlify:

```env
REACT_APP_EMAILJS_SERVICE_ID=your_service_id
REACT_APP_EMAILJS_TEMPLATE_ID=your_template_id
REACT_APP_EMAILJS_PUBLIC_KEY=your_public_key
```

The email template uses these variables: `from_name`, `from_email`, `subject`, `message`.

## Project layout

```
src/
  components/   UI sections and pages
  data/         project and case-study content (projects.js)
  hooks/        shared React hooks
public/
  projects/     project screenshots
```

To add or edit a project, change `src/data/projects.js`.
