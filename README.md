# Veo 3.1 Video Generator

An AI-powered video generation platform using Google Veo 3.1 to create 8K ultra realistic cinematic videos.

## Features

- 🎬 Generate ultra-realistic 8K cinematic videos
- ⚡ Powered by Google Veo 3.1 AI
- 🎨 Customizable duration, aspect ratio, and quality
- 📱 Responsive design with beautiful UI
- 🎯 Real-time video generation tracking
- 📦 Video gallery with download options

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Google Veo API key (optional - works with demo mode without API key)

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Create a `.env.local` file (optional):

```bash
GOOGLE_VEO_API_KEY=your_api_key_here
```

4. Run the development server:

```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

1. Enter a detailed video prompt describing your vision
2. Select video duration (3-30 seconds)
3. Choose aspect ratio (16:9, 9:16, 1:1, 21:9)
4. Select quality (4K or 8K)
5. Click "Generate Video" and wait for AI to create your video
6. View and download your generated videos from the gallery

## Deployment

Deploy to Vercel with one click:

```bash
vercel deploy --prod
```

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Google Veo 3.1 API

## License

MIT
