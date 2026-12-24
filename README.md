# AUVREN Residences

[**Explore the live site**](https://djordje3002.github.io/Solco3D/)

![Los Angeles at golden hour](city.jpg)

A scroll-controlled architectural tour of a fictional residential tower in Westwood, Los Angeles. Rise above the palms, follow the travertine seam up the bronze façade and cross the terrace into the living room. Reverse the scroll to travel back through the same scene.

## The walkthrough

![The façade and stone loggias](tower.jpg)

- Scroll, swipe or use the chapter controls to move through the tour.
- Choose **Skip tour** to go straight to the project overview.
- Explore the horizontal architecture gallery and expand the residence plans.
- Use the viewing form to prepare an email draft or copy a request. The form has no backend and makes no reservations.

![An outdoor room above Westwood](terrace.jpg)

## [Stay for sunset](https://djordje3002.github.io/Solco3D/#sunset)

At the end of the tour, bronze shutters turn to reveal Westwood at dusk. Scroll to bring on the city lights or select **Play sunset** for a 12.5-second time-lapse. Pause, replay or scroll back to golden hour.

![The terrace overlooking Westwood after dark](night.jpg)

## How it works

The scene combines generated architectural images with CSS perspective, layered architectural surfaces and sliding glass panels. JavaScript maps scroll progress to the camera position, chapter titles and gallery movement. The site respects the system's reduced motion setting.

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

