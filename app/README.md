# To-do, built by Line

Built by Line: this app was generated, checked and reviewed with Line, then exported as a static site.

Open `index.html` for the list of pages (10): Add task, Complete tasks, Delete task, Edit task due date, Edit task text, Filter tasks, No pages, Overdue tasks, Set due date, Set priority.

- `pages/`: each page, bundled (React included) to run in the browser.
- `api.js`: the app's backend, run in the browser over its mock data (`src/db.json`); changes are kept in this browser's localStorage.
- `src/`: the app's own source (pages, components, services, kinds, atoms, molecules, features, mock data).

Every link is relative, so the folder works served from any path (for example a subfolder of a GitHub Pages site).
