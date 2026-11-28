# 💖 A Little World Made for You - Customization Guide

Welcome! This website was designed with love, elegance, and extreme attention to detail to make your girlfriend feel like the most loved and cherished person in the world.

Everything has been designed so you can customize it in **under 5 minutes** without touching complex code!

---

## 📸 1. How & Where to Insert Her Photographs

### Step 1: Copy Your Photos
Place her photos inside this folder:
```
public/assets/images/
```
*(e.g., `public/assets/images/photo1.jpg`, `photo2.jpg`, `photo3.jpg`...)*

### Step 2: Link Them in the Code
Open `src/config/siteContent.js` in your editor. Find the `gallery` array:
```javascript
gallery: [
  {
    id: 1,
    image: "/assets/images/photo1.jpg", // 👈 Change to your photo path here
    caption: "The smile that completely melts away every bit of worry in my day.",
    date: "A sunny afternoon",
    tag: "Pure Joy",
    rotation: -3
  },
  ...
]
```
> **Note:** The website comes pre-loaded with high-aesthetic placeholders, so even if you haven't added photos yet, it looks 100% complete and gorgeous!

---

## ✍️ 2. How to Edit Her Name, Birthday Date, & Messages

All text lives in **one single file**:
👉 `src/config/siteContent.js`

Open this file to customize:
- **Her Name & Nicknames**:
  ```javascript
  herName: "Sophia", // 👈 Put her real name here
  nicknames: ["My Love", "My Soulmate", "My Safe Place", ...],
  birthdayDate: "November 28",
  ```
- **The 15 Reasons Why She Is Special**:
  Each of the 15 interactive cards has a `title`, `description`, and `icon`. You can adjust them to mention personal inside jokes, the way she laughs, or sweet moments.
- **Your Love Letter (Inside the Wax Envelope)**:
  Edit the `letter` object:
  ```javascript
  salutation: "My Dearest, Most Precious Girl,",
  paragraphs: [
    "Your custom romantic paragraphs here...",
  ],
  signature: "Yours, always ❤️"
  ```
- **Our Memory Lane (Timeline)**:
  Update the dates, chapter titles, personal stories, and milestone photos in the `timeline` list.

---

## 🎵 3. Background Music

The website has a **built-in romantic piano arpeggio synthesizer** powered by the Web Audio API. It works offline, never fails to load, and requires no external downloads!

If you want to use a specific romantic MP3 song:
1. Put your song into `public/assets/audio/romantic.mp3`.
2. In `src/config/siteContent.js`, set:
   ```javascript
   audio: {
     url: '/assets/audio/romantic.mp3',
     trackTitle: "Our Favourite Song",
   }
   ```
3. The visible play/pause button is located at the top-right corner of the website. As per browser policies, it waits for user interaction before playing sound.

---

## 🚀 4. How to Run the Website

### To run locally:
In the project directory terminal, run:
```bash
npm run dev
```
Open the URL shown (`http://localhost:3000/her-birthday/`) in your browser to experience the website!

### To build for deployment:
```bash
npm run build
```
The production-ready output will be in the `dist` folder. When pushing to `main`, `.github/workflows/deploy.yml` automatically deploys the built site to GitHub Pages (with **Settings → Pages → Source** set to **GitHub Actions**).

---

## 🎁 Included Features & Highlights:
- ✨ **Hero Screen**: Her name with a gentle typewriter animation cycling romantic nicknames.
- 🖼️ **Polaroid Photo Gallery**: Realistic washi tape styling, gentle tilt physics, and a full-screen interactive lightbox.
- 💖 **15 Reasons Why You Are Special**: Interactive cards that flip to reveal secret reasons, live progress bar, and celebration unlock.
- 💌 **Animated Wax-Sealed Envelope**: Realistic 3D envelope with a wax seal that breaks open and slides out parchment stationery.
- 🛤️ **Our Memory Lane**: Vertical timeline with glowing line and milestone snapshots.
- 🎂 **Interactive Birthday Cake**: 3 realistic flickering candles that can be blown out by clicking "Make a Wish" or tapping candles individually, playing a gentle blowing sound and launching multi-colored confetti.
- 🌌 **Starry Sky Final Vow**: Constellations, shooting stars, the requested romantic birthday quote, and an interactive "Send Virtual Hugs & Kisses" button!
- 🖱️ **Romantic Desktop Cursor**: Glowing rose halo and fairy-dust sparkle trails.
