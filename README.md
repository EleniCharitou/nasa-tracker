# EONET Tracker (NASA Incident Dashboard)

![Nuxt 4](https://img.shields.io/badge/Nuxt%204-00DC82?style=for-the-badge&logo=nuxtdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Pinia](https://img.shields.io/badge/Pinia-FFD859?style=for-the-badge&logo=vue.js&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)

A real-time natural event tracking application with a dashboard, that visualizes satellite data from NASA's EONET (Earth Observatory Natural Event Tracker) API.

## 🚀 How to Get the NASA Incident Dashboard Running on Your Local Machine

Follow these steps:

## 1. Prerequisites
Ensure you have the following installed:
- **Node.js:** v18.x or higher (Verify with `node -v`)
- **npm:** Comes with Node.js
- **Git:** Optional, but recommended for cloning

## 2. Obtain the Source Code
You can get the code in two ways:

### Option A: Clone via Git
Open your terminal and run:
```bash
git clone https://github.com/EleniCharitou/nasa-tracker.git
```

### Option B: Download ZIP
Click the green "Code" button at the top of this GitHub page and select "Download ZIP". Once downloaded, extract the contents to a folder.

## 3. Navigate & Install
Open your terminal or command prompt and move into the project directory. This is a vital step, you must be inside the folder where the `package.json` file lives.
```bash
# Move into the project folder
cd nasa-tracker

# Install all necessary libraries
npm install
```

## 4. Launch the Application
Start the development server:
```bash
npm run dev
```

## 5. Access the Dashboard
Once the terminal displays the local URL, open your browser and go to:
[http://localhost:3000](http://localhost:3000)

# 🛠 Troubleshooting Common Issues
- **NASA API Latency:** If you see a loading spinner or a "Busy" message on first load, wait for the built-in Retry Logic to kick in. NASA's EONET servers can be slow during peak hours.
- **Missing 'node_modules':** If you get an error saying "nuxt not found," ensure you ran `npm install` inside the correct folder.

# Architecture & Decisions/trade-offs

### 1. State-Driven UI

Rather than relying on complex routing, I organized the application in States:

- **Initial State:** Initial page where no data is loaded.
- **Loading State:** Active during API calls and visible with an AppLoader.
- **Success State:** Renders the Map/List dashboard once data is validated.
- **Error/Retry State:** Handles the 503 error with a retry countdown mechanism.
- **Safety Net:** Added `app/error.vue` to handle fatal application errors.

### 2. Store Splitting

Used Pinia Stores to split global state into three specialized stores:

- `events.ts`: Handles data fetching from NASA and implements "Defensive Programming" retry logic.
- `ui.ts`: Manages selected incident states like selected incident ID, sorting, and modal visibility.
- `analytics.ts`: Tracks user interaction with incidents and handles persistent local storage.

### 3. Technical Refinements

- **Popup-to-Modal:** Implemented Event Delegation on the map container. Since Leaflet Popups are rendered outside Vue's virtual DOM, I used `data-*` attributes and a delegated click listener to bridge raw Leaflet HTML interactions with Pinia store actions, enabling reliable map interactions triggering incident modals.
- **API Parsing:** To ensure resilience against API inconsistencies, I implemented a custom response parser that attempts JSON parsing even if NASA's API incorrectly returns a `text/plain` header, preventing dashboard failures.
- **CSS/UX Architecture:** Established a Z-index hierarchy for overlapping UI elements, ensuring persistent Analytics panel, interactive Leaflet markers, and full-screen Incident Modal do not visually conflict, maintaining clear functional depth for users.

### 4. Error handling

Due to frequent 503 Service Unavailable errors from NASA's servers (especially during rush hours), I implemented the following layers:

- **Retry-After Logic:** The app reads the `retry_after` header from the error response to sync the countdown timer.
- **Demo Mode:** A fallback system using a snapshot of real NASA data, ensuring the app remains testable even during API downtime.
- **Catch-all Error Boundary:** Using Nuxt’s `showError` utility, if the API returns a fatal 500 Internal Server Error, the app redirects to a custom error page rather than leaving users on a broken dashboard.

### 5. Extra Features

- Categories are extracted dynamically from API responses so that updates or new types added by NASA are automatically incorporated.
- To prevent the "Gray Void" issue common in Leaflet when layout shifts occur, I implemented a ResizeObserver that forces re-calculation of map dimensions.
- Used Composables (`app/composables/useFormatters.ts`) for utility functions like date formatting and text truncation to keep components clean.
- Implemented basic accessibility standards such as keyboard navigation, semantic markup, and screen reader support for broader usability.

# Known Limitations

- **Data Consistency:** The NASA EONET API is used with a limit=250 parameter to fetch only the most recent incidents. Because this is a "moving window" of data, an incident you clicked yesterday might be replaced by a newer one today. If an older incident is no longer in the current 250-item list, the Analytics panel will show it as an 'Unknown Incident' since its metadata is no longer available in the current fetch
- **Pagination:** Currently renders all events at once; implementing pagination or virtual scrolling is recommended for larger datasets to maintain performance.
- **Clustering:** High-density markers (e.g., wildfire clusters) may overlap on mobile devices, so marker clustering is suggested as future enhancement.

# 📊 Analytics Implementation

The "Top 5 clicked incidents" feature tracks user interest levels:

- Managed within a Pinia store (`analytics.ts`) so counts stay synchronized whether clicking on map markers or list rows.
- Uses localStorage for persistence across sessions, it can be reseted manually via an analytics panel button.
- Utilizes an object-based lookup for fast tracking, sorted getter transforms this object into an ordered list for display.
