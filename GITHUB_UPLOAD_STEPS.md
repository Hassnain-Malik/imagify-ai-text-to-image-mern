# GitHub upload steps (commit one module at a time)

Run these commands in the VS Code terminal, inside your repository folder
(`imagify-ai-text-to-image-mern`, the one that already has `.git`).

IMPORTANT: Commit each module AFTER you have really checked it (open the app, see it work).
Do not paste all commands in one go. Every commit stores the real time it was made, and your
instructor can see it. Work in modules, test, then commit.

Before the first commit, copy `client`, `server`, `README.md` and `.gitignore` from this zip
into your repository folder.

## Commit 1 - Initial project setup (only if you have not done it already)
```
git add README.md .gitignore
git commit -m "Muhammad Hassnain | BSE241003 | Initial project setup"
git push -u origin main
```

## Commit 2 - Project structure and client setup (Vite, React, Tailwind)
Test: `cd client`, `npm install`, `npm run dev` runs without errors.
```
git add client/package.json client/vite.config.js client/postcss.config.js client/tailwind.config.js client/index.html client/.env.example client/public client/src/index.css client/src/main.jsx
git commit -m "Muhammad Hassnain | BSE241003 | Created project structure and client setup"
git push
```

## Commit 3 - Project assets
```
git add client/src/assets
git commit -m "Muhammad Hassnain | BSE241003 | Added project assets (images and icons)"
git push
```

## Commit 4 - Frontend interface (landing page)
```
git add client/src/components/Navbar.jsx client/src/components/Header.jsx client/src/components/Steps.jsx client/src/components/Description.jsx client/src/components/Testimonials.jsx client/src/components/GenerateBtn.jsx client/src/components/Footer.jsx client/src/pages/Home.jsx
git commit -m "Muhammad Hassnain | BSE241003 | Implemented frontend interface (Navbar, Header, Steps, Testimonials, Footer)"
git push
```

## Commit 5 - Result and Buy Credit pages
```
git add client/src/pages/Result.jsx client/src/pages/BuyCredit.jsx
git commit -m "Muhammad Hassnain | BSE241003 | Added Result page and Buy Credit page"
git push
```

## Commit 6 - App routing, context and login popup
```
git add client/src/App.jsx client/src/context client/src/components/Login.jsx
git commit -m "Muhammad Hassnain | BSE241003 | Added routing, app context and login popup"
git push
```

## Commit 7 - Backend setup (Express server and MongoDB connection)
Test: `cd server`, `npm install`, `npm run server` shows "Database Connected".
```
git add server/package.json server/.env.example server/server.js server/config
git commit -m "Muhammad Hassnain | BSE241003 | Created Express server and MongoDB connection"
git push
```

## Commit 8 - User authentication API
```
git add server/models server/controllers server/middlewares server/routes
git commit -m "Muhammad Hassnain | BSE241003 | Implemented user model, register, login and credits API"
git push
```

## Commit 9 - Final documentation and completion
```
git add .
git commit -m "Muhammad Hassnain | BSE241003 | Final project completion and README update"
git push
```

## Check after every push
```
git status
git log --oneline
```
`git status` should say "nothing to commit, working tree clean". Open your repository page on
GitHub and make sure the new commit is visible. NEVER upload the `.env` files or `node_modules`
(the `.gitignore` already blocks them).
