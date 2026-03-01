## Cursor Cloud specific instructions

This is a minimal vanilla JavaScript project with no build tools, package manager, or framework.

### Running the app

The app is browser-based (uses DOM APIs). Serve it with any static file server:

```
npx http-server /workspace -p 8080
```

Then open `http://localhost:8080/` in a browser.

### Key files

- `index.html` — Entry point
- `app.js` — Todo list application logic
- `style.css` — Styles
- `foo.js` — Original demo script (standalone, not part of the todo app)

### Notes

- There is no package.json, linter, test framework, or build system. No dependencies to install.
- `foo.js` uses `alert()`/`confirm()` which are browser-only APIs and will error if run with `node foo.js`.
