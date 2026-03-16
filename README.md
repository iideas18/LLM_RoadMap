# 🧠 LLM Expert Roadmap

A comprehensive, interactive web app that guides you from **ML foundations** to **frontier LLM research** — with curated resources, hands-on projects, and progress tracking.

**[🌐 Live Demo →](https://iideas18.github.io/LLM_RoadMap/)**

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| **6-Phase Roadmap** | Progressive learning path from math foundations to research frontiers |
| **Interactive Mindmap** | Canvas-based, zoomable mind map with clickable nodes linked to resources |
| **Progress Tracker** | 25 milestones with localStorage persistence and circular progress ring |
| **Phase Progress Bars** | Visual completion bars on each roadmap phase |
| **Curated Resources** | 30+ books, courses, papers, tools, and communities with real links |
| **12 Hands-On Projects** | Beginner to expert projects with GitHub repos and tutorials |
| **Essential Toolbox** | Frameworks, inference engines, vector DBs, and app frameworks |
| **Skills Matrix** | Competency grid with animated proficiency bars |
| **Study Notes** | Per-phase collapsible note-taking, saved locally |
| **Study Time Tracker** | Start/stop timer per phase to track study hours |
| **Export / Import** | Back up and restore all progress, notes, time, and bookmarks as JSON |
| **Resource Bookmarks** | Star ⭐ your favorite resources for quick access |
| **Global Search** | Fuzzy search across roadmap, resources, milestones, and skills (`/` or `Ctrl+K`) |
| **Keyboard Shortcuts** | `J`/`K` navigate, `T` theme, `N` next task, `?` help |
| **Dark / Light Theme** | Toggle with persistence, no flash on reload |
| **Collapsible Phases** | Click phase titles to expand/collapse — state remembered |
| **Related Resources** | Each phase links to relevant books, projects, and tools |
| **Scroll Animations** | Fade-in effects as sections enter the viewport |
| **PWA Support** | Installable, works offline via service worker |
| **Print Stylesheet** | Clean black-on-white output for `Ctrl+P` |
| **Mobile Responsive** | Hamburger nav, touch support on mindmap, fluid layout |

---

## 📁 Project Structure

```
LLM_RoadMap/
├── index.html            # Main page (hero, overview, mindmap, roadmap, skills, progress)
├── css/
│   └── style.css         # All styles (dark/light themes, responsive, print, animations)
├── js/
│   ├── app.js            # Theme, search, progress, notes, timer, bookmarks, shortcuts
│   └── mindmap.js        # Canvas mindmap with click navigation & progress coloring
├── pages/
│   ├── resources.html    # 30+ curated resources with bookmark buttons
│   ├── projects.html     # 12 hands-on projects from beginner to expert
│   └── toolbox.html      # Essential frameworks, inference engines, vector DBs
├── favicon.svg           # Brain icon favicon
├── manifest.json         # PWA manifest
├── sw.js                 # Service worker for offline caching
└── README.md
```

---

## 🚀 Getting Started

### View Locally

```bash
# Clone the repo
git clone https://github.com/iideas18/LLM_RoadMap.git
cd LLM_RoadMap

# Serve with any HTTP server
python3 -m http.server 8080
# or
npx serve .
```

Then open [http://localhost:8080](http://localhost:8080).

### Deploy to GitHub Pages

1. Push to GitHub
2. Go to **Settings → Pages**
3. Set source to **Deploy from branch → main → / (root)**
4. Your site will be live at `https://<username>.github.io/LLM_RoadMap/`

---

## 🛠 Tech Stack

- **Pure HTML / CSS / JavaScript** — no frameworks, no build step
- **Canvas API** — interactive mindmap with pan, zoom, hover, click
- **localStorage** — progress, notes, study time, bookmarks, theme, collapsed states
- **CSS Custom Properties** — seamless dark/light theming
- **Service Worker** — cache-first offline support
- **Intersection Observer** — scroll animations and lazy skill bar animation

---

## 📊 The Roadmap

| Phase | Topic | Duration |
|-------|-------|----------|
| **1** | Mathematical & Programming Foundations | 2–3 months |
| **2** | NLP Core Knowledge | 2–3 months |
| **3** | LLM Architecture & Pre-training | 3–4 months |
| **4** | Fine-Tuning & Alignment | 2–3 months |
| **5** | LLM Applications & Engineering | 3–4 months |
| **6** | Frontier Research & Specialization | Ongoing |

---

## 📝 License

This project is open source and available for personal and educational use.

---

## 🤝 Contributing

Contributions welcome! Feel free to:
- Add new resources or projects
- Fix broken links
- Improve mobile experience
- Suggest new features

Open an issue or submit a pull request.

---

*Built with ❤️ for the LLM learning community.*
