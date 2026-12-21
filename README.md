# Shule — Learn your way

A mobile-first, installable study companion prototype for learners following Kenya's Competency-Based Curriculum (CBC). It includes grade selection from PP1 through Grade 12, learning-area overviews, expandable topic strands, grade-banded mathematics practice questions with locally saved best scores, and an interactive tutor demo with simple, movie-scene, and TV-episode explanation styles.

## Run locally

Serve this folder over localhost (service workers require localhost or HTTPS), for example:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000` on a phone or desktop browser. On a supported device, use the browser's install/add-to-home-screen option.

## Publish

Pushing to `main` runs the GitHub Pages deployment workflow. The first run may need GitHub Pages enabled for the repository; the workflow requests the Pages deployment permissions and publishes the site over HTTPS.

## Scope and next integration

The curriculum data is a starter overview of learning areas and strands, not an exhaustive or official KICD syllabus. Practice currently contains sample mathematics questions grouped by broad grade bands, not a complete grade-specific question bank. Confirm grade- and pathway-specific content with current KICD designs and the learner's school. Tutor replies are scripted examples; connecting a real AI model requires a secure server-side API and age-appropriate safety controls. Do not put an AI provider key in browser code.
