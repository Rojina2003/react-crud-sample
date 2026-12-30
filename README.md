# React CRUD Sample

Static CRUD app (no backend). Data lives in React state and resets on page reload.

## Run

    npm install
    npm run dev

Then open the URL shown (usually http://localhost:5173).
Needs a current Node.js LTS release.

## Structure

    src/
      main.jsx               entry point
      App.jsx                state and CRUD logic
      components/UserForm.jsx    create / update
      components/UserTable.jsx   read / delete
      data/users.js          static seed data
