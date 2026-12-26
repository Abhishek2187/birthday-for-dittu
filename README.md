# Birthday page for Dittu

A single-page React birthday surprise. No backend: all state lives in Redux while the page is open.

What it has:

- A sky that goes from dusk to midnight as you scroll, with glass cards over it
- The couple photo as the main frame, with a halo that keeps changing colour
- Five more photos, each with a romantic line. Tap one to open it full size
- A birthday cake with five candles. Blow them out by tapping, with the button, or with your breath into the microphone. Then make a wish, which is saved on the page
- A gift box at the end. Open it to get a teddy holding the message, a chocolate bar, and gifts that pop out

## Set up

You need Node.js 18 or newer.

```
npm install
npm run dev
```

Then open the address it prints, usually http://localhost:5173.

## Build a single file

```
npm run build
```

This creates `dist/index.html`. You can double-click it to open it in a browser. The Google Fonts need an internet connection. To put the page online, upload the `dist` folder to Netlify, Vercel or GitHub Pages.

## Make it yours

Everything personal is in `src/data/content.js`:

- `HER_NAME` is the name in the headline
- `COUPLE` and `MOMENTS` hold the photo paths, alt text and captions
- `COPY` holds every line of text, including the teddy's message

Photos live in `public/photos`. Keep the file names, or update the paths in `content.js`.

## Note on the microphone

Blowing with your breath needs microphone permission. Browsers only allow it on `localhost` or an HTTPS address. If the mic is not available, tapping the candles or the "Blow out all the candles" button does the same thing.
