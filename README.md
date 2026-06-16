# GlowAI Bangalore

AI-Powered Beauty Salon Discovery & Booking Platform for Bangalore

## Overview

GlowAI Bangalore is an AI-driven beauty salon marketplace that helps users discover, compare, and book premium salons across Bangalore.

The platform combines salon discovery, intelligent recommendations, appointment booking, and an AI beauty concierge powered by Google's Gemini AI.

Built for the **AI Startup Buildathon 2026 – Beauty Salon Marketplace Challenge**.

---

## Features

### AI Beauty Concierge

* Personalized salon recommendations
* Beauty and grooming guidance
* Haircare recommendations
* Skincare suggestions
* Bridal makeup consultation assistance

### Salon Discovery

* Browse premium salons across Bangalore
* Filter by location
* Compare ratings and services
* Explore salon profiles

### Appointment Booking

* Interactive booking workflow
* Service selection
* Date and time scheduling
* Booking management

### Premium UI Experience

* Modern startup-style design
* Mobile responsive interface
* Elegant salon discovery experience
* Real-time AI interactions

---

## Technology Stack

### Frontend

* React 19
* TypeScript
* Vite
* Tailwind CSS
* Lucide Icons

### Backend

* Express.js
* Node.js

### AI

* Google Gemini API
* @google/genai SDK

---

## Project Structure

```text
.
├── src/
│   ├── components/
│   ├── App.tsx
│   ├── types.ts
│   └── main.tsx
│
├── server.ts
├── package.json
├── tsconfig.json
└── README.md
```

---

## Local Setup

### Clone Repository

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env` file:

```env
GEMINI_API_KEY=YOUR_GEMINI_API_KEY
```

### Run Development Server

```bash
npm run dev
```

Application will be available at:

```text
http://localhost:3000
```

---

## AI Configuration

Generate a Gemini API Key from Google AI Studio:

https://aistudio.google.com

Add the key to:

```env
GEMINI_API_KEY=YOUR_KEY
```

---

## Future Enhancements

* AI Skin Analysis
* Firebase Authentication
* User Profiles
* Saved Salons
* AI-powered Review Summaries
* Real-time Appointment Availability
* Payment Gateway Integration

---

## Buildathon Submission

Challenge:
AI Startup Buildathon 2026 – Beauty Salon Marketplace Challenge

Theme:
AI-Powered Beauty Salon Marketplace

Project:
GlowAI Bangalore

---

Built with ❤️ using React, Express and Google Gemini AI.
