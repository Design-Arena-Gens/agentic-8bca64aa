'use client';

import { useState } from 'react';
import { VideoGenerator } from '@/components/VideoGenerator';
import { VideoGallery } from '@/components/VideoGallery';

export default function Home() {
  const [generatedVideos, setGeneratedVideos] = useState<Array<{
    id: string;
    prompt: string;
    status: 'generating' | 'completed' | 'failed';
    videoUrl?: string;
    thumbnail?: string;
    createdAt: Date;
  }>>([]);

  const handleVideoGenerated = (video: any) => {
    setGeneratedVideos(prev => [video, ...prev]);
  };

  const handleVideoUpdate = (id: string, updates: any) => {
    setGeneratedVideos(prev =>
      prev.map(v => v.id === id ? { ...v, ...updates } : v)
    );
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950">
      {/* Header */}
      <div className="border-b border-purple-500/20 bg-black/30 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400">
                Veo 3.1 Video Studio
              </h1>
              <p className="text-purple-300/70 text-sm">
                Generate 8K Ultra Realistic Cinematic Videos with AI
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Video Generator */}
          <VideoGenerator
            onVideoGenerated={handleVideoGenerated}
            onVideoUpdate={handleVideoUpdate}
          />

          {/* Video Gallery */}
          <VideoGallery videos={generatedVideos} />
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-purple-500/20 bg-black/30 backdrop-blur-xl mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-purple-300/50 text-sm">
            Powered by Google Veo 3.1 AI • 8K Ultra HD • Cinematic Quality
          </p>
        </div>
      </div>
    </main>
  );
}
