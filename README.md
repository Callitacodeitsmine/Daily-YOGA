# Project 2 — PranaFlow: Guided Yoga Studio (Static Web App)
 
## Problem Statement
Following a yoga routine at home usually means pausing videos, watching the
clock and working out what comes next. PranaFlow is a **React-based guided
practice app** that plays a curated pose sequence with video, a hold timer,
transition prep time and voiceover cues. It is built for static deployment on
GitHub Pages.
 
## Architecture
 
```mermaid
erDiagram
    SEQUENCE }o--o{ POSE : contains
    SEQUENCE {
        string title
    }
    POSE {
        string name
        string category
        string level
        string description
        string focus_cue
        string video_file
        string audio_file
    }
```
 
**Practice session flow**
 
```mermaid
flowchart LR
    SEL[Choose curated sequence] --> LOAD[Load pose video and details]
    ASSETS[(./assets/<br/>.mp4 and .ogg)] --> LOAD
    LOAD --> PREP[Transition prep<br/>Off / 5s / 10s]
    PREP --> HOLD[Hold timer<br/>30s / 45s / 60s]
    HOLD --> NEXT{More poses?}
    NEXT -->|yes| LOAD
    NEXT -->|no| DONE[Session complete]
```
 
## Tech Stack
- **Frontend** — React
- **Media** — MP4 pose videos, OGG voiceover audio
- **Hosting** — GitHub Pages (static), media referenced by relative `./assets/` paths
## What Was Built
| Feature | Purpose |
|---|---|
| Curated sequences | Full Body Mobility & Flow, Morning Wake-Up, Core & Back Strength, Restorative Cool Down |
| Pose library | 18 guided exercises |
| Video player | Shows the current pose and its position in the flow (e.g. Pose 2 of 8) |
| Session timer | Circular countdown with pause/resume, previous and next |
| Hold duration | 30s, 45s or 60s per pose |
| Transition prep | Off, 5s or 10s between poses |
| Voiceover | Audio cues that can be enabled or disabled |
| Pose details | Category, level, description and focus cue |
| Session sequence | Ordered pose list with durations and estimated total time |
 
## Screenshots
 
| Screen | Description |
|---|---|
| ![Practice screen](pranaflow/public/assets/1.png) | Video player, timer controls and session sequence |
 
## Media Contract
 
| Asset | Example |
|---|---|
| Pose video | `act_elevatedshoulderstretch.mp4` |
| Start voiceover | `act_elevatedshoulderstretch_start.ogg` |
 
## Run Locally
 
```bash
npm install
npm run dev
```
 
Run these from the folder containing `package.json`, then open the local URL
shown in the terminal.
 
## What I'd Do Differently at Scale
- Move pose and sequence data into a JSON file, so new routines need no code changes.
- Let users build and save their own sequences.
- Preload the next pose's video and audio to avoid gaps between poses.
- Add offline support and keyboard / screen reader accessibility.
 
