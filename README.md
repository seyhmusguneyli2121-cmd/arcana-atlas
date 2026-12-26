# Arcana Atlas

A modern, free tarot web platform. 78 cards, 16 spreads, encyclopedia, journal and more.

## Tech stack
React 19, TypeScript, Vite, Tailwind CSS v4, React Router.

## Development
```bash
npm install
npm run dev
```
Open http://127.0.0.1:5173

## Build
```bash
npm run build
npm run preview
```

## Deploy (Render)
The repo includes `render.yaml` (Render Blueprint). In the Render dashboard, choose **New > Blueprint**, connect the repo, and apply. Build command: `npm install && npm run build`. Publish dir: `dist`. Card images are served locally from `public/cards/`.

## Credits
- Card images: 1909 Rider-Waite-Smith (Pamela Colman Smith), public domain.
- Card data: Taro's Tarot (tarostarot.com), CC BY 4.0.

## License
Code: MIT. Data: CC BY 4.0. Images: public domain.