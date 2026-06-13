🚀 Project Specification — “Anivio: Gamified Anime Streaming Platform”
🎯 Goal

Build a gamified anime streaming web application called Anivio, where users watch anime, earn XP, unlock badges, and compete on global leaderboards.
The app combines anime streaming, gamification, and social engagement with a sleek, modern design.

🧩 Core Features
🎮 Gamification System

Only logged-in users participate in XP earning.
XP Rules:

+10 XP for first 10 minutes of watching an episode.

Multiplier increases per 10-minute block (2x, 3x, 4x, 5x).

Finishing an episode continues streak; skipping resets to base 10 XP.

+25 XP for signing up.

+50 XP for downloading an episode.

+100 XP for sharing an episode on social media.

+50 XP for following official social pages (YouTube, X, Reddit, Facebook).

🏆 Badges & Achievements System

Unlockable achievements based on activity:

“First Watch” – watched your first episode.

“Binge Watcher” – watched 10+ episodes in one day.

“Social Butterfly” – shared on social media.

“Collector” – downloaded 5 episodes.

“Streak Master” – maintained a 5-episode streak.

Badges are shown in the user profile and leaderboard.

🪙 XP → Level Conversion & Ranking Tiers

XP converts into user levels.

Level thresholds: every 1,000 XP = +1 level.

Tiers:

Bronze (Lvl 1–9)

Silver (Lvl 10–24)

Gold (Lvl 25–49)

Platinum (Lvl 50–99)

Diamond (Lvl 100+)

Levels and tiers shown on profile and leaderboard.

💬 Community Chat / Watch Party

Users can watch episodes together via synchronized playback (WebRTC / Socket.io).

Real-time group chat and emoji reactions.

Room system: private (invite link) or public sessions.

XP bonus (+20 XP) for participating in watch parties.

🔥 Dark Mode & Theming System

Toggle between Dark / Light mode.

Auto-theme detection based on OS preferences.

Custom accent colors per user (saved in profile).

Consistent styling via Tailwind theme config.

📺 Smart Resume

Automatically track playback progress per user.

Resume any episode where the user left off.

Resume data stored in backend user profile (e.g., last_episode_id, timestamp).

Display “Continue Watching” section on Home page.

🛡️ Rate Limiting & Security

Implement API rate limiting (Express middleware).

Restrict XP gain to legitimate activity:

Prevent XP farming by skipping/refreshing.

Validate playback duration.

Throttle download and share endpoints.

Sanitize user input, secure auth tokens, enable CORS safely.

🧱 Pages
🏠 Home

Hero banner: 1-minute highlight reel (multiple anime clips).

Sections:

“Continue Watching” (Smart Resume)

“Currently Airing”

“Top Rated Anime”

“Trending This Week”

🔥 Popular

Display currently most popular anime based on:

Views, shares, or XP activity.

Filter/sort options (by genre, rating, release year).

⏳ Upcoming

List upcoming anime releases with countdown timers.

Show trailers (if available).

Allow users to “Set Reminder” (adds to watchlist).

🧍 Profile

Show user info: avatar, username, email, XP, level, tier.

Sections:

“Watched Anime”

“Downloaded Episodes”

“Badges & Achievements”

“Settings” (theme, password, social links)

🏆 Leaderboard

Global ranking by:

XP

Total Watch Time

Level

Number of Badges

Pagination and search.

⚙️ Tech Stack

Frontend:

React + Next.js

Tailwind CSS (with dark/light theming)

Zustand / Redux Toolkit for state management

Backend:

Node.js + Express.js

MongoDB (Mongoose models)

Socket.io (real-time chat/watch party)

JWT for authentication

Rate limiting via express-rate-limit

Other Integrations:

Anime data from AniList API or Jikan API

Cloud storage or proxy for streaming content (demo-safe)

Video playback via HLS.js

Deployment:

Frontend → Vercel

Backend → Railway / Render

Database → MongoDB Atlas

💡 Bonus Enhancements

🧠 Recommendation engine (based on watched genres).

🧾 Admin dashboard for managing anime database and user XP.

📱 PWA support for mobile devices.

🧩 API endpoints versioned (v1/v2) for scalability.

🧭 Development Workflow in Windsurf

Step 1 – Architecture

“Read project-spec.md and generate a full folder structure for Anivio (frontend + backend + shared).”

Step 2 – Backend Setup

“Implement backend with Express, JWT auth, MongoDB models (User, Anime, XPHistory, Badge, WatchSession).”

Step 3 – Frontend Pages

“Generate Next.js pages (Home, Popular, Upcoming, Profile, Leaderboard) with Tailwind and dark mode.”

Step 4 – Gamification Logic

“In backend, create XP calculation utility and APIs to update user XP and streaks as per spec.”

Step 5 – Watch Party & Chat

“Integrate Socket.io for real-time chat and synchronized playback in WatchParty component.”

Step 6 – Resume & Rate Limiting

“Add Smart Resume tracking and implement rate limiting middleware in Express routes.”

Step 7 – Polish UI

“Add theme switcher, profile badges, leaderboard cards, and responsive animations.”

Step 8 – Testing & Deployment

“Generate Jest tests for XP logic, API endpoints, and UI components. Prepare Dockerfile for deployment.”