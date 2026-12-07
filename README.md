# Animated Portfolio

A playful portfolio site with an interactive **Hallway Tour**: an illustrated guide walks along a parallax hallway, talks you through the story, and opens doors to reveal college, work experience and side projects.

Plain HTML, CSS and JavaScript. No libraries, no build step.

## Edit your content
Everything (name, college, jobs, projects, socials, and what the guide says) lives in **`js/data.js`**.

## Run locally
Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

## Deploy
Drop the folder on Vercel, Netlify or GitHub Pages; no build settings needed.

## Files
- `index.html`: homepage markup
- `css/style.css`: homepage styles
- `css/tour.css`: character rig, hallway, doors, panels
- `js/character.js`: the SVG guide
- `js/tour.js`: tour engine (walking, camera, parallax, doors, speech)
- `js/main.js`: homepage interactions
