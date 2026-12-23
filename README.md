# DABubble

DABubble is a chat app in the style of Slack with channels, direct messages and threads. It is a project from the frontend course at Developer Akademie, built after the Figma template of the course.

## Built with

- Angular 22 with standalone components
- TypeScript
- SCSS
- Firebase Authentication and Cloud Firestore

## Getting started

```bash
git clone https://github.com/SelOz34/DaBubble.git
cd DaBubble
npm install
```

Create the local Firebase config before the first start:

1. Copy `src/environments/environment.example.ts` and name the copy `environment.ts`.
2. Open the project settings in the Firebase console and copy the web config.
3. Paste the values into `environment.ts`. Git ignores this file.

```bash
npm start
```

Then open `http://localhost:4200/`.

## Project structure

```
src/
  styles.scss            only loads app/dabubble_style
  environments/          Firebase config: the template and your local copy
  app/
    app.routes.ts        one route per page
    pages/               one component per route
    shared/services/     services used by the whole app
    dabubble_style/      variables, reset and global classes
firestore.rules          access rules of the database
```
