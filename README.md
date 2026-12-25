# Auvren Residences · Architectural walkthrough

[**Walk through Auvren](https://djordje3002.github.io/Solco3D/) · [Jump to sunset](https://djordje3002.github.io/Solco3D/#sunset) · [Camera design](#how-it-works) · [Run locally](#run-locally)

Travel from the Westwood skyline through a tower façade and into a living room. The entire route works in reverse. JavaScript maps scroll position to a camera path through layered architectural images and CSS perspective transforms.

[![Golden hour above Westwood](city.jpg)](https://djordje3002.github.io/Solco3D/)

**Try reversing the camera.** Stop as the glass panels part, then scroll upward. The panels, camera and chapter titles retrace the same sequence. At the terrace, **Play sunset** takes over the final transition.

## The walkthrough

![The façade and stone loggias](tower.jpg)

- Scroll, swipe or use the chapter controls to move through the tour.
- Choose **Skip tour** to go straight to the project overview.
- Explore the horizontal architecture gallery and expand the residence plans.
- Use the viewing form to prepare an email draft or copy a request. The form has no backend and makes no reservations.

![An outdoor room above Westwood](terrace.jpg)

## Stay for sunset

At the end of the tour, bronze shutters turn to reveal Westwood at dusk. Scroll to bring on the city lights or select **Play sunset** for a 12.5-second time-lapse. Pause, replay or scroll back to golden hour.

![The terrace overlooking Westwood after dark](night.jpg)

## How it works

The guided route lets the scene use detailed images for the façade, terrace and room. The tradeoff is a fixed path through the building. Free movement would reveal areas outside the images.

In [tour.js](tour.js), `showEvening()` staggers the rotation of 19 shutter fins. As the gap opens, the daylight terrace fades into its night view, points of light appear and the clock advances. The same progress value drives both manual scrolling and timed playback. Reduced motion is supported.

| File | Purpose |
| --- | --- |
| `index.html` | Page structure, wordmark and interactive sections |
| `style.css` | Typography, responsive layouts and motion preferences |
| `tour.js` | Camera path, chapter navigation, gallery, form and sunset playback |
| `*.jpg` | Five local architectural visualizations |

## Run locally

Open `index.html` in a modern browser, or run `python3 -m http.server 8080` from the repository and visit [localhost:8080](http://localhost:8080). No package installation or build is required. GitHub Pages serves the root of `main`.

![Interior with walnut cabinetry and a sunset view](room.jpg)

This is a design concept inspired by a screen recording. The imagery is AI-generated and the building specifications are illustrative.
