# Mark Otinga | Developer portfolio

React 19, React Router 7, Lucide and Create React App. Tested with Node 24.

## Setup

Run npm ci then npm start. Open http://localhost:3000.

- npm test -- --watchAll=false --runInBand runs navigation, filters and draft tests.
- npm run build creates build/. Serve at the domain root with unknown routes rewritten to index.html.
- npm audit lists advisories. Review react-scripts before deployment. Recheck the Jest mapping for react-router/dom when updating the runner.

## Content

src/App.js handles routing, titles and page descriptions. Shared styles live in src/App.css. Edit pages in src/components. Update project groups, categories and technologies in projectData.js. ProjectPreview.js maps featured repositories to local images for Home and Projects.

- The SkillX board comes from development2/images/image1.jpeg. HealthAware uses the saved feature importance output of CatBoost_Final.ipynb. ConnectU and Kifuko show excerpts from PeerMatchingController.php and PocketManager.cs.
- CommentIQ uses a concept diagram in src/assets/commentiq.svg. Its dedicated page is /projects/commentiq. Keep its development status, implementation notes and reported test counts aligned with the CommentIQ development log. The portfolio never calls the analysis API.
- Experience links to public/Forage-Startup-Simulation.pdf. The CV is public/Mark-Otinga-CV.pdf. Treat both as public downloads and review replacements before committing.
- TafutaWorks links to the initiative’s YouTube channel and offers an email submission or a prefilled partnership enquiry.

## Release checks

Run the test suite and production build. Verify that deep links resolve to the React app and PDF links return the documents. For a local preview when port 3000 is occupied, set the PORT environment variable before starting the development server.

## Inquiries

Collaborate.js validates fields and prepares a mailto link. Visitors must send it themselves. Long drafts use copy to avoid URL limits. Clipboard access may require HTTPS. Manual selection works offline once loaded.

For Laravel, replace draft preparation in submit with an API request using stable field keys. Validate and rate-limit on the server. Preserve input on errors and only report success after confirmation. The hidden field alone cannot stop spam. No server or persistence is included.
