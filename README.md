<h1 align="center">Auvren Residences</h1>

<p align="center">Travel from the Westwood skyline through a glass façade to a living room overlooking Los Angeles.</p>

<p align="center"><a href="https://djordje3002.github.io/Solco3D/"><strong>Walk through Auvren ↗</strong></a> &nbsp; · &nbsp; JavaScript · CSS perspective · Scroll animation</p>

[![Golden hour above Westwood](city.jpg)](https://djordje3002.github.io/Solco3D/)

[Jump to sunset](https://djordje3002.github.io/Solco3D/#sunset) · [Camera design](#how-it-works) · [Run locally](#run-locally)

## Reverse the camera at the glass

Stop as the glass panels part, then scroll up. The panels, camera and chapter titles retrace the same sequence. JavaScript maps scroll position to a path through layered architectural images, so you can move in either direction.

On the terrace, choose **Play sunset** to hand the last transition over to a timer.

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

[Walk through Auvren ↗](https://djordje3002.github.io/Solco3D/) · [More interactive projects](https://github.com/Djordje3002#03--creative-development--3d)
