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
- **Analytics**: [Firebase for Google Analytics](https://firebase.google.com/docs/analytics)

## 🏁 Getting Started

To get the project running on your local machine, follow these steps:

### 1. Set Up Environment Variables

First, you need to add your Firebase project credentials. Create a file named `.env.local` in the root of your project and copy the contents of `.env` into it. Then, fill in the values from your Firebase project's web app configuration.

Your `.env.local` should look like this:

```
NEXT_PUBLIC_FIREBASE_PROJECT_ID="your-project-id"
NEXT_PUBLIC_FIREBASE_APP_ID="your-app-id"
NEXT_PUBLIC_FIREBASE_API_KEY="your-api-key"
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="your-auth-domain"
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET="your-storage-bucket"
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="your-sender-id"
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID="your-measurement-id"
```

### 2. Install Dependencies

Next, install the necessary npm packages.

```bash
npm install
```

### 3. Run the Development Server

Once the dependencies are installed, you can start the development server:

```bash
npm run dev
```

This will start the app on [http://localhost:9002](http://localhost:9002). You can now open this URL in your browser to play the game.

## 📱 Progressive Web App (PWA) Configuration

This application is set up to be a Progressive Web App (PWA), which allows it to be "installed" on a user's device. For this to work correctly, you must provide your own app icons.

### How to Generate and Place PWA Icons

1.  **Create a Base Image**: Start with a square logo for your app. A size of 512x512 pixels is ideal.

2.  **Use an Online Icon Generator**: The easiest way to get all the required sizes is to use a PWA icon generator. A great option is the [**PWA Asset Generator**](https://pwa-asset-generator.vercel.app/).

3.  **Generate and Download**: Upload your logo to the generator. It will process it and provide a `.zip` file containing all the necessary icons and the `manifest.json` file.

4.  **Place Icons in Your Project**:
    *   Unzip the downloaded folder.
    *   Create a folder at `public/icons`.
    *   Copy the `icon-192x192.png` and `icon-512x512.png` files from the downloaded folder into your new `public/icons` directory.

Once these icons are in place, browsers will be able to show your app's logo when prompting a user to install it.

##  Monetization with Google AdSense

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
