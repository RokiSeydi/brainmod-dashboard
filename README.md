# BrainMod Dashboard

A modern, responsive mental health dashboard for practitioners to monitor patient progress using AI-driven analytics.

## Features

- 📊 **Patient Management**: View and manage patient profiles with comprehensive metrics
- 🧠 **AI Insights**: Get AI-powered recommendations and session prep summaries
- 📈 **Data Visualization**: Interactive charts showing mood trends, sleep patterns, and HRV scores
- 🚨 **Alert System**: Real-time notifications for critical patient status changes
- 📱 **Responsive Design**: Works seamlessly on desktop and mobile devices
- 🎨 **Modern UI**: Clean, professional interface built with Tailwind CSS

## Tech Stack

- **React 19** - Modern React with latest features
- **TypeScript** - Type-safe development
- **Vite** - Fast development and building
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library
- **Recharts** - Composable charting library

## Getting Started

### Prerequisites

- Node.js 18+ (recommended: Node.js 20+)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production  
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
src/
  components/
    Dashboard.tsx     # Main dashboard component
  App.tsx            # Root component
  main.tsx           # Application entry point
  index.css          # Global styles with Tailwind
```

## Usage

1. **Patient Selection**: Click on any patient in the sidebar to view their detailed profile
2. **Filtering**: Use the filter buttons (All, Urgent, Recent, Changes) to find specific patients
3. **Search**: Use the search bar to find patients by name or condition
4. **AI Insights**: View AI-generated insights and session preparation notes
5. **Profile Modal**: Click "View Full Profile" for detailed patient analytics

## Features Overview

### Patient Dashboard
- Real-time patient list with risk indicators
- Quick metrics display (mood, sleep, HRV)
- Filter and search functionality

### AI Alerts
- Critical, warning, and positive alerts
- Timestamp tracking
- Patient-specific notifications

### Patient Profiles
- Comprehensive patient information
- Treatment progress tracking
- Risk factor assessment
- Interactive charts and metrics

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.
