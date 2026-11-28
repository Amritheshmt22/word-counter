# Word Counter

A small text-analysis tool that counts words, characters, sentences, and paragraphs, and estimates reading time. Runs entirely in the browser with plain HTML, CSS, and JavaScript. No libraries, no build step, nothing leaves the page.

## Features

- Live stats that update on every keystroke
- Words, characters, characters without spaces, sentences, and paragraphs
- Reading-time estimate based on 200 words per minute
- Handles extra spaces, blank lines, and whitespace-only input sensibly
- Clear button to reset
- Responsive layout for desktop and mobile

## How to Use

Open `index.html` in any modern browser, then type or paste text into the box. Every count updates instantly.

## Files

- `index.html` - page structure
- `styles.css` - styling and responsive layout
- `script.js` - counting logic

## Running the Tests

`test-runner.html` is a small local test harness used during development. Open it in a browser and it runs functional checks (word, character, sentence and paragraph counts, reading time, live updates, clear) and prints the results on the page. It is not needed to use the app.

## Note

Built with AI assistance as a daily frontend practice project.
