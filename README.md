# Smart Home Automation

A smart home management application built with React Native, Expo, Firebase, and Python FastAPI. It provides a centralized interface to monitor simulated home conditions and control connected smart devices.

## Project Overview

Smart Home Automation aims to make home management easier through a modern mobile application with device controls, AI assistance, activity tracking, and a Python backend.

**Project Type:** Academic / Portfolio Project  
**Development Status:** In Progress  
**Platform:** Android (Expo React Native)

## Features

- Firebase Authentication for user login and registration
- Smart device controls:
  - Living Room Light
  - Fan
  - Air Conditioner
  - Door Lock
- Dashboard for home device management
- AI Assistant powered by OpenAI
- Voice transcription API
- Temperature and humidity monitoring (simulated values)
- Energy consumption tracking (demo simulation)
- Activity History
- Notifications and Settings
- Profile and Privacy & Security screens
- Scenes for smart home actions
- Python backend with FastAPI
- Advanced webcam streaming endpoint using OpenCV

## Application Screenshots

### Smart Home Dashboard

![Smart Home Dashboard](screenshots/dashboard.png)

### Environment Monitoring

![Environment Monitoring](screenshots/environment.png)

### AI Assistant

![AI Assistant](screenshots/ai-assistant.png)

## Technology Stack

### Frontend

- React Native
- Expo
- TypeScript
- Expo Router

### Backend

- Python
- FastAPI
- OpenAI API
- OpenCV

### Database and Authentication

- Firebase Authentication
- Cloud Firestore
- Firebase Admin SDK

## Project Structure

```text
SmartHomeAutomation/
├── assets/
├── src/
│   ├── app/
│   ├── theme/
│   └── utils/
├── backend/
│   └── main.py
├── app.json
├── package.json
├── eas.json
└── README.md
```

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/khadenaina252-ops/naina.git
cd naina
```

### 2. Install Frontend Dependencies

```bash
npm install
```

### 3. Configure Firebase

- Create a Firebase project.
- Enable Firebase Authentication.
- Set up Cloud Firestore.
- Configure the Firebase settings required by the application.
- Add the required Android Firebase configuration file.

Never share private Firebase service account credentials.

### 4. Start the Frontend

```bash
npx expo start
```

Use an Android emulator or a compatible device to run the application.

## Backend Setup

### 1. Open the Backend Directory

```bash
cd backend
```

### 2. Install Python Dependencies

```bash
py -m pip install fastapi uvicorn python-dotenv openai firebase-admin python-multipart opencv-python
```

### 3. Configure Environment Variables

Create a `.env` file inside the backend directory:

```env
OPENAI_API_KEY=your_openai_api_key
GOOGLE_APPLICATION_CREDENTIALS=serviceAccountKey.json
```

Place your Firebase Admin SDK service account JSON file in the backend directory, or configure the credentials path using the environment variable.

**Important:** Never upload `.env` or `serviceAccountKey.json` to GitHub.

### 4. Run the Backend

```bash
py -m uvicorn main:app --reload
```

Backend URL:

```text
http://127.0.0.1:8000
```

API documentation:

```text
http://127.0.0.1:8000/docs
```

## Backend API Endpoints

| Method | Endpoint         | Description         |
| ------ | ---------------- | ------------------- |
| GET    | `/`              | Backend status      |
| POST   | `/chat`          | AI Assistant        |
| POST   | `/transcribe`    | Voice transcription |
| GET    | `/camera/stream` | Webcam video stream |

The webcam streaming endpoint is intended for local development and requires an accessible webcam.

## Important Project Notes

- Temperature, humidity, and energy values currently use simulation/demo logic. They are not readings from physical sensors.
- Energy usage is currently session-based and may reset when the application reloads.
- Device controls are implemented in the current software environment. Physical hardware integration is a future enhancement.
- Live camera streaming requires the backend computer's webcam and is not a hosted camera feed.

## Future Enhancements

- Integration with physical IoT devices and sensors
- Real-time temperature and humidity monitoring
- Persistent energy consumption analytics
- Improved security and notification features
- Cloud deployment and live application demo
- Expanded automation using smart home hardware

## Author

**Naina Khade**

IT / Web Development Student  
Nagpur, Maharashtra, India

GitHub: [khadenaina252-ops](https://github.com/khadenaina252-ops)

LinkedIn: [Naina Khade](https://linkedin.com/in/naina-khade-25579b3a5)

---

Developed as a Smart Home Automation project using modern mobile development, cloud services, and AI technologies.
