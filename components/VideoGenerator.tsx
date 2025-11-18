'use client';

import { useState } from 'react';

interface VideoGeneratorProps {
  onVideoGenerated: (video: any) => void;
  onVideoUpdate: (id: string, updates: any) => void;
}

export function VideoGenerator({ onVideoGenerated, onVideoUpdate }: VideoGeneratorProps) {
  const [prompt, setPrompt] = useState('');
  const [duration, setDuration] = useState('5');
  const [aspectRatio, setAspectRatio] = useState('16:9');
  const [quality, setQuality] = useState('8k');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    const videoId = Date.now().toString();
    const newVideo = {
      id: videoId,
      prompt,
      status: 'generating' as const,
      createdAt: new Date(),
    };

    onVideoGenerated(newVideo);
    setIsGenerating(true);

    try {
      const response = await fetch('/api/generate-video', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt,
          duration: parseInt(duration),
          aspectRatio,
          quality,
        }),
      });

      const data = await response.json();

      if (data.success) {
        onVideoUpdate(videoId, {
          status: 'completed',
          videoUrl: data.videoUrl,
          thumbnail: data.thumbnail,
        });
      } else {
        onVideoUpdate(videoId, {
          status: 'failed',
        });
      }
    } catch (error) {
      onVideoUpdate(videoId, {
        status: 'failed',
      });
    } finally {
      setIsGenerating(false);
      setPrompt('');
    }
  };

  return (
    <div className="bg-black/40 backdrop-blur-xl rounded-2xl border border-purple-500/20 p-6 shadow-2xl">
      <div className="space-y-6">
        {/* Title */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Create Your Video</h2>
          <p className="text-purple-300/70 text-sm">
            Describe your vision and let Veo 3.1 bring it to life
          </p>
        </div>

        {/* Prompt Input */}
        <div>
          <label className="block text-sm font-medium text-purple-300 mb-2">
            Video Prompt
          </label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="A cinematic shot of a sunset over the ocean with dramatic clouds, waves crashing on the shore, golden hour lighting, ultra realistic, 8K quality..."
            className="w-full h-32 px-4 py-3 bg-black/50 border border-purple-500/30 rounded-xl text-white placeholder-purple-300/40 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-transparent resize-none"
            disabled={isGenerating}
          />
        </div>

        {/* Settings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Duration */}
          <div>
            <label className="block text-sm font-medium text-purple-300 mb-2">
              Duration
            </label>
            <select
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="w-full px-4 py-3 bg-black/50 border border-purple-500/30 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-transparent"
              disabled={isGenerating}
            >
              <option value="3">3 seconds</option>
              <option value="5">5 seconds</option>
              <option value="10">10 seconds</option>
              <option value="15">15 seconds</option>
              <option value="30">30 seconds</option>
            </select>
          </div>

          {/* Aspect Ratio */}
          <div>
            <label className="block text-sm font-medium text-purple-300 mb-2">
              Aspect Ratio
            </label>
            <select
              value={aspectRatio}
              onChange={(e) => setAspectRatio(e.target.value)}
              className="w-full px-4 py-3 bg-black/50 border border-purple-500/30 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-transparent"
              disabled={isGenerating}
            >
              <option value="16:9">16:9 (Landscape)</option>
              <option value="9:16">9:16 (Portrait)</option>
              <option value="1:1">1:1 (Square)</option>
              <option value="21:9">21:9 (Cinematic)</option>
            </select>
          </div>

          {/* Quality */}
          <div>
            <label className="block text-sm font-medium text-purple-300 mb-2">
              Quality
            </label>
            <select
              value={quality}
              onChange={(e) => setQuality(e.target.value)}
              className="w-full px-4 py-3 bg-black/50 border border-purple-500/30 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-transparent"
              disabled={isGenerating}
            >
              <option value="4k">4K Ultra HD</option>
              <option value="8k">8K Ultra HD</option>
            </select>
          </div>
        </div>

        {/* Generate Button */}
        <button
          onClick={handleGenerate}
          disabled={!prompt.trim() || isGenerating}
          className="w-full px-6 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-3 shadow-lg shadow-purple-500/50"
        >
          {isGenerating ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Generating Video...
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Generate Video
            </>
          )}
        </button>

        {/* Info Banner */}
        <div className="bg-purple-500/10 border border-purple-500/20 rounded-xl p-4">
          <div className="flex gap-3">
            <svg className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div className="text-sm text-purple-300/80">
              <p className="font-medium mb-1">Pro Tips:</p>
              <ul className="list-disc list-inside space-y-1 text-purple-300/60">
                <li>Be specific about lighting, camera angles, and movements</li>
                <li>Include visual style keywords (cinematic, realistic, dramatic)</li>
                <li>Mention atmosphere and mood for better results</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
