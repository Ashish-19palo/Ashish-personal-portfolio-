# Ashish Palo: portfolio

React + Vite, Framer Motion and Lucide icons. Needs Node.js 20 or newer.

## Run it

```bash
npm install
npm run dev
```

`npm run build` creates the finished site in `dist`.

## Update it

All text lives in `src/data`, so you don't need to edit components.

| To change | Edit |
| --- | --- |
| Name, intro, photo, contact details, menu, About | `src/data/profile.js` |
| Experience | `src/data/experience.js` |
| Skills | `src/data/skills.js` |
| Creative work | `src/data/projects.js` |
| Achievements, certifications, education | `src/data/achievements.js` |
| Colours, fonts, spacing | `src/styles/tokens.css` |

**Your photo:** save it as `public/profile.jpg` and set `photo: 'profile.jpg'` in `profile.js`. A 4:5 portrait works best.

**A project:** save the image or video in `public/projects`, then set `image: 'projects/name.jpg'` or `video: 'projects/name.mp4'` in `projects.js`. The placeholder goes away by itself. Images up to 1600 px wide and videos under about 10 MB keep the site fast.

## Publish it

Push this folder to GitHub, then import the repository at vercel.com or netlify.com. Both detect Vite. If asked, the build command is `npm run build` and the output folder is `dist`.

## Contact form

The form checks its fields, then opens the visitor's email app with the message filled in. It does not send by itself. To receive messages directly, connect a form service in `src/components/ContactForm.jsx`.
