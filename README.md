# Vibhuti's Celestial Birthday ✨

A magical, interactive, and deeply personal birthday celebration website created for Vibhuti. This application features immersive 3D animations, real-time interactions, and a celestial aesthetic designed to make her special day unforgettable.

## 🌟 Features

- **3D Crystal Heart**: A beautiful, interactive 3D heart centerpiece that reacts to touch and mouse movement.
- **Mood Atmosphere**: Switch between **Romantic**, **Dreamy**, and **Midnight** themes, each with its own color palette and synchronized music.
- **Interactive Love Meter**: A playful way to "charge" the world with love.
- **"Crack a Smile" Fortune Cookie**: A celestial orb that reveals sweet, random messages when tapped.
- **Celestial Wish Jar**: A direct connection to the stars! Wishes sent through the jar are automatically delivered to a Discord channel via webhook.
- **Interactive Birthday Cake**: A virtual cake with a lightable candle and celebratory confetti bursts.
- **Touch Sparkle Trail**: A magical trail of stars that follows every touch or mouse movement.
- **Mobile-First Design**: Optimized for a premium experience on smartphones, ensuring every interaction feels native and smooth.

## 🚀 Tech Stack

- **React 18** + **Vite**
- **Three.js** (for 3D rendering)
- **Framer Motion** (for fluid animations)
- **Tailwind CSS** (for styling)
- **Lucide React** (for iconography)
- **Discord Webhooks** (for real-time wish delivery)

## 🛠️ Setup & Deployment

### Local Development

1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file and add your Discord Webhook URL:
   ```env
   VITE_DISCORD_WEBHOOK_URL=your_webhook_url_here
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

### Deploying to Vercel

1. **Push to GitHub**: Upload your code to a new GitHub repository.
2. **Import to Vercel**:
   - Go to [Vercel](https://vercel.com) and log in.
   - Click **"Add New"** -> **"Project"**.
   - Import your GitHub repository.
3. **Configure Environment Variables**:
   - In the Vercel project settings, go to the **"Environment Variables"** section.
   - Add `VITE_DISCORD_WEBHOOK_URL` and paste your Discord webhook URL.
4. **Deploy**: Click **"Deploy"**. Vercel will automatically build and host your site!

---

Created with ❤️ for Vibhuti.
