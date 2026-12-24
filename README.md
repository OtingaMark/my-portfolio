# Mark Otinga | Developer portfolio

React 19, React Router 7, Lucide and Create React App. Tested with Node 24.

## Setup

Use Node 24 and npm ci, then npm start for development.

- npm test -- --watchAll=false --runInBand runs navigation, filters and draft tests.
- npm run build creates static HTML for every route in build/ and hydrates the same React components on navigation. Preview with python -m http.server 3099 --directory build.
- npm audit lists advisories. Review react-scripts before deployment. Recheck the Jest mapping for react-router/dom when updating the runner.

## Deployment

Netlify uses netlify.toml, Node 24 and the existing production branch. The prerender script uses Node module hooks, the Babel tools already in the CRA dependency tree and the asset manifest. Use the complete npm run build command. Static routes resolve to their own index.html, so avoid a forced rewrite to the homepage. The sitemap and canonicals use https://markotinga.netlify.app. Fingerprinted files have immutable cache headers.

The public activity feed only requests GitHub after a visitor clicks. Successful responses are cached in memory for 15 minutes. It requires no secrets.

## Content

src/App.js handles routing, titles and page descriptions. Shared styles live in src/App.css. Edit pages in src/components. Update project groups, categories and technologies in projectData.js. ProjectPreview.js maps featured repositories to local images for Home and Projects.

- The SkillX board comes from development2/images/image1.jpeg. HealthAware uses the saved feature importance output of CatBoost_Final.ipynb. ConnectU and Kifuko show excerpts from PeerMatchingController.php and PocketManager.cs.
- CommentIQ shows the actual local React workspace using synthetic data, alongside a workflow diagram. ChickenVillage-3D uses the timing table from CinematicController.cpp. The /projects/commentiq case study distinguishes a completed ForgeHacks submission from a prototype and cites the December 2026 development report. The portfolio never calls the analysis API.
- Experience links separately to public/Walmart-Advanced-Software-Engineering.pdf and public/Forage-Startup-Simulation.pdf. The CV is public/Mark-Otinga-CV.pdf. Treat these as public downloads and review replacements before committing.
- TafutaWorks links to the initiative’s YouTube channel and offers an email submission or a prefilled partnership enquiry.

## Release checks

Run the test suite and production build. Verify that deep links resolve to the React app and PDF links return the documents. For a local preview when port 3000 is occupied, set the PORT environment variable before starting the development server.

## Inquiries

Collaborate.js validates fields and prepares a mailto link. Visitors must send it themselves. Long drafts use copy to avoid URL limits. Clipboard access may require HTTPS. Manual selection works offline once loaded.

For Laravel, replace draft preparation in submit with an API request using stable field keys. Validate and rate-limit on the server. Preserve input on errors and only report success after confirmation. The hidden field alone cannot stop spam. No server or persistence is included.
