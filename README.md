# Mark Otinga | Developer portfolio

React 19, React Router 7, Lucide and Create React App. Tested with Node 24.

## Setup

Run npm ci then npm start. Open http://localhost:3000.

- npm test -- --watchAll=false --runInBand runs navigation, filters and draft tests.
- npm run build creates build/. Serve at the domain root with unknown routes rewritten to index.html.
- npm audit lists advisories. Review react-scripts before deployment. Recheck the Jest mapping for react-router/dom when updating the runner.

## Content

src/App.js handles routing and titles. Shared styles live in src/App.css. Edit pages in src/components. Update project groups, categories and technologies in projectData.js. ProjectPreview.js maps featured repositories to local images for Home and Projects. The SkillX board comes from development2/images/image1.jpeg. HealthAware uses the saved feature importance output of CatBoost_Final.ipynb. The other captures show excerpts from PeerMatchingController.php and PocketManager.cs. Replace null entries in TafutaWorks.js with approved material. Experience.js distinguishes simulations from employment.

## Inquiries

Collaborate.js validates fields and prepares a mailto link. Visitors must send it themselves. Long drafts use copy to avoid URL limits. Clipboard access may require HTTPS. Manual selection works offline once loaded.

For Laravel, replace draft preparation in submit with an API request using stable field keys. Validate and rate-limit on the server. Preserve input on errors and only report success after confirmation. The hidden field alone cannot stop spam. No server or persistence is included.
