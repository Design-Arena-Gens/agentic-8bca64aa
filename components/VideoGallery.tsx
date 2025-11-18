'use client';

interface Video {
  id: string;
  prompt: string;
  status: 'generating' | 'completed' | 'failed';
  videoUrl?: string;
  thumbnail?: string;
  createdAt: Date;
}

interface VideoGalleryProps {
  videos: Video[];
}

export function VideoGallery({ videos }: VideoGalleryProps) {
  if (videos.length === 0) {
    return (
      <div className="bg-black/40 backdrop-blur-xl rounded-2xl border border-purple-500/20 p-12 shadow-2xl">
        <div className="text-center">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-purple-500/10 flex items-center justify-center">
            <svg className="w-10 h-10 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">No videos yet</h3>
          <p className="text-purple-300/60">
            Create your first AI-generated video using the form above
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-white">Your Videos</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {videos.map((video) => (
          <div
            key={video.id}
            className="bg-black/40 backdrop-blur-xl rounded-xl border border-purple-500/20 overflow-hidden shadow-xl hover:shadow-purple-500/20 transition-all duration-300 group"
          >
            {/* Video Preview */}
            <div className="aspect-video bg-gradient-to-br from-purple-900/20 to-pink-900/20 relative">
              {video.status === 'generating' && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <svg className="animate-spin h-12 w-12 text-purple-400 mx-auto mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <p className="text-purple-300 text-sm">Generating...</p>
                  </div>
                </div>
              )}
              {video.status === 'completed' && video.videoUrl && (
                <video
                  src={video.videoUrl}
                  poster={video.thumbnail}
                  controls
                  className="w-full h-full object-cover"
                />
              )}
              {video.status === 'failed' && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <svg className="h-12 w-12 text-red-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p className="text-red-300 text-sm">Generation failed</p>
                  </div>
                </div>
              )}

              {/* Status Badge */}
              <div className="absolute top-3 right-3">
                {video.status === 'generating' && (
                  <span className="px-3 py-1 bg-yellow-500/90 text-yellow-100 text-xs font-medium rounded-full">
                    Generating
                  </span>
                )}
                {video.status === 'completed' && (
                  <span className="px-3 py-1 bg-green-500/90 text-green-100 text-xs font-medium rounded-full">
                    Completed
                  </span>
                )}
                {video.status === 'failed' && (
                  <span className="px-3 py-1 bg-red-500/90 text-red-100 text-xs font-medium rounded-full">
                    Failed
                  </span>
                )}
              </div>
            </div>

            {/* Video Info */}
            <div className="p-4">
              <p className="text-purple-200 text-sm line-clamp-2 mb-2">
                {video.prompt}
              </p>
              <div className="flex items-center justify-between text-xs text-purple-300/50">
                <span>{new Date(video.createdAt).toLocaleTimeString()}</span>
                {video.status === 'completed' && video.videoUrl && (
                  <a
                    href={video.videoUrl}
                    download
                    className="text-purple-400 hover:text-purple-300 transition-colors"
                  >
                    Download
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
