# Backpack Optimizer 🎒

A React-based web application that generates personalized packing lists for hiking and outdoor adventures using AI recommendations.

![Backpack Optimizer Demo](./public/bcktrip.gif)

## Overview

The Backpack Optimizer helps outdoor enthusiasts pack efficiently by providing AI-generated packing recommendations based on trip type, climate conditions, destination, and weight constraints. Users can track which items they already own and see real-time weight calculations.

## Features

- **Smart Recommendations**: AI-powered packing suggestions based on trip parameters
- **Weight Tracking**: Real-time calculation of total and owned item weights
- **Interactive Checklist**: Mark items you already own with visual feedback
- **Categorized Items**: Items grouped by Essential, Optional, and Luxury categories
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Tech Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS
- **Icons**: React Icons
- **State Management**: React Hooks
- **Build Tool**: Create React App

## API Endpoints

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| `POST` | `/api/packing-list` | Generate personalized packing list | `{ tripType, climate, weightLimit, destination }` |

### Request Example
```json
{
  "tripType": "Day hike",
  "climate": "Hot", 
  "weightLimit": 10,
  "destination": "Desert (e.g., Joshua Tree, Mojave)"
}
```

### Response Example
```json
{
  "essential": [
    {
      "item": "Water bottles",
      "weight": 1.5,
      "category": "hydration"
    }
  ],
  "optional": [...],
  "luxury": [...]
}
```

## Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/sd6400/f25-not-a-chatbot-gilleon.git
   cd backpack-optimizer
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open in browser**
   Navigate to `http://localhost:3000`

