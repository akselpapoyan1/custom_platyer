# 🎬 Custom HLS Video Player — Yeda Labs Assignment

This project is a custom-built **React + TypeScript + Vite** video player created for the **Yeda Labs Developer Assignment**.  
It implements a fully custom video player UI (no third-party video players) with **HLS streaming**, **resolution switching**, and **chapter-based timeline interactions** based on the provided Figma design.

---

## 🚀 Features

### 🎥 Custom Video Player UI  
All controls (play, pause, current time, total time, timeline, chapter markers, resolution menu, etc.) are built manually without any third-party players.

### 📡 HLS Streaming Support  
- Uses **hls.js** to load and play `.m3u8` playlists.  
- Automatically falls back to native HLS playback for Safari.

### 🖥️ Resolution Switching  
- Fetches available video quality levels from `hls.js`.  
- Users can switch between resolutions (e.g., 720p, 1080p).  
- Includes "Auto" mode.

### 🧭 Chapters Timeline  
- Timeline visually displays video chapters.  
- Hovering shows:
  - Hovered timestamp  
  - Chapter name  
- Clicking seeks the video to that position.

### 🎨 Styled Using TailwindCSS  
Pixel-accurate UI based on Figma, implemented with Tailwind.

---

## 📦 Tech Stack

- **React 18**
- **TypeScript**
- **Vite**
- **TailwindCSS**
- **hls.js**
- Custom-built controls & timeline system

---

## 🛠️ Installation & Setup
- npm install 
- npm run dev