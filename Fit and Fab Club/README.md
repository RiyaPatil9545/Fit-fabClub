# Fit and Fab Club

A modern fitness application built with React that allows users to browse and learn about various exercises. The application features a comprehensive database of exercises categorized by body parts and includes YouTube video demonstrations.

## Features

- Browse exercises by body part
- Search functionality for exercises
- Detailed exercise information with animated demonstrations
- Related YouTube videos for each exercise
- Similar exercises recommendations
- Responsive design for all devices

## Technologies Used

- React.js
- Material-UI
- RapidAPI (ExerciseDB and YouTube Search)
- React Router
- CSS3

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/fit-and-fab-club.git
cd fit-and-fab-club
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory and add your RapidAPI key:
```
VITE_RAPID_API_KEY=your_rapidapi_key_here
```

4. Start the development server:
```bash
npm run dev
```

5. Open [http://localhost:5173](http://localhost:5173) to view the application in your browser.

### API Setup

This project uses two APIs from RapidAPI:
1. ExerciseDB API - For exercise data
2. YouTube Search API - For exercise videos

To use these APIs:
1. Sign up for a RapidAPI account at [RapidAPI](https://rapidapi.com)
2. Subscribe to both APIs
3. Copy your API key and add it to the `.env` file

## Usage

- Use the search bar to find specific exercises
- Click on body part categories to filter exercises
- Click on an exercise card to view detailed information
- Watch related YouTube videos for proper form and technique
- Browse similar exercises based on target muscle or equipment

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License - see the LICENSE file for details.
