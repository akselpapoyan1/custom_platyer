import { VideoPlayer } from '@/components/video-player/VideoPlayer';
import type { VideoData } from '@/types/video';

const videoData: VideoData = {
  hlsPlaylistUrl: "https://vz-50e60d70-540.b-cdn.net/b87ac5f4-2cf0-42d1-acc8-32a89d3c71c7/playlist.m3u8",
  videoLength: 348,
  chapters: [
    { title: "Introduction & Course Overview", start: 0, end: 14 },
    { title: "Curiosity's Role in Critical & Creative Thinking", start: 15, end: 57 },
    { title: "Analytical vs Creative Thinking Explained", start: 58, end: 116 },
    { title: "Building Your Bank of Dots", start: 117, end: 138 },
    { title: "Practical Strategies to Stay Curious", start: 139, end: 225 },
    { title: "Benefits of Curiosity", start: 226, end: 312 },
    { title: "Conclusion & Recap", start: 313, end: 348 }
  ]
};

const Index = () => {
  return (
    <main className="min-h-screen bg-background flex items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-5xl">
        <h1 className="sr-only">HLS Video Player - Yeda Labs Assignment</h1>
        <VideoPlayer 
          hlsUrl={videoData.hlsPlaylistUrl}
          chapters={videoData.chapters}
        />
      </div>
    </main>
  );
};

export default Index;