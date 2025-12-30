# ReflexTap: The Ultimate Reflex Game

Welcome to ReflexTap! This is a simple, addictive, and fun reflex-based game built to test your timing and concentration. The goal is to tap the screen at the exact moment the interactive element changes color. Succeed, and your streak grows; fail, and you have to start over.

This project was built with Next.js and demonstrates how to create a simple, polished web game complete with PWA support, AI-powered feedback, and monetization placeholders.

![ReflexTap Gameplay](https://i.imgur.com/rLzO3qj.png)

## ✨ Features

- **Simple & Addictive Gameplay**: Easy to learn, hard to master.
- **Progressive Web App (PWA)**: Installable on mobile and desktop devices for an app-like experience.
- **Responsive Design**: Looks and plays great on any screen size.
- **AI-Powered Feedback**: Uses Genkit to provide encouraging, dynamic feedback on near-misses.
- **Sound Effects**: Audio cues for success and failure using Tone.js.
- **Persistent High Score**: Your best streak is saved locally in your browser.
- **Monetization Ready**: Clear placeholders and instructions for integrating Google AdSense.

## 🚀 Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (React)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [ShadCN/UI](https://ui.shadcn.com/)
- **AI/Generative**: [Genkit](https://firebase.google.com/docs/genkit) for AI-powered feedback.
- **Audio**: [Tone.js](https://tonejs.github.io/) for web audio.
- **Fonts**: [Geist](https://vercel.com/font) for a clean, modern look.

## 🏁 Getting Started

To get the project running on your local machine, follow these steps:

### 1. Install Dependencies

First, you need to install the necessary npm packages. Open your terminal and run:

```bash
npm install
```

### 2. Run the Development Server

Once the dependencies are installed, you can start the development server:

```bash
npm run dev
```

This will start the app on [http://localhost:9002](http://localhost:9002). You can now open this URL in your browser to play the game.

##  monetization Monetization with Google AdSense

This project is set up with placeholders to make adding Google AdSense straightforward.

### How to Connect Your AdSense Account

1.  **Get an AdSense Account**: If you don't have one, sign up for [Google AdSense](https://www.google.com/adsense/start/). Once approved, Google will provide you with a unique **Publisher ID** (e.g., `ca-pub-XXXXXXXXXXXXXXXX`).

2.  **Add the AdSense Script to Your App**:
    - Open the file `src/app/layout.tsx`.
    - Find the comment block in the `<head>` section that says `** HOW TO ADD GOOGLE ADSENSE **`.
    - Paste the script tag provided by AdSense and replace `'ca-pub-your-id'` with your actual Publisher ID.

3.  **Place Your Ad Unit Code**:
    - The "Game Over" screen includes an ad placeholder. Open the file `src/components/AdPlaceholder.tsx`.
    - Inside this component, you'll find a comment `<!-- Your AdSense ad unit code will go here -->`.
    - In your AdSense account, create a new **Display Ad unit**. AdSense will give you a code snippet that looks like `<ins class="adsbygoogle">...`.
    - Paste this snippet into the `AdPlaceholder.tsx` component, replacing the placeholder paragraph.

## 📱 Progressive Web App (PWA) Configuration

The application is configured to be a PWA, but you need to provide the icons yourself.

- **Manifest File**: The PWA settings are defined in `public/manifest.json`.
- **Icons**: The manifest references icons in the `public/icons/` directory. You must create the following icon files for the PWA to be fully functional:
  - `public/icons/icon-192x192.png`
  - `public/icons/icon-512x512.png`

Once you add these icons, users will be able to "install" your app to their home screen on supported devices.
