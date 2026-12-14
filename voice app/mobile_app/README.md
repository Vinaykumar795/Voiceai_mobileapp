# VoiceAI Task Manager — Flutter Mobile App

Native Flutter & Dart mobile application matching the VoiceAI mobile UI screen-by-screen using pure Flutter widgets (no WebView, Capacitor, Cordova, or Ionic).

## Shared Backend Connection

This app connects to the exact same Express + SQLite backend (`voiceai-app-fullstack/voiceai-app/server/index.js`) as the web application:
- Android emulator default: `http://10.0.2.2:4000`
- iOS simulator / macOS / Windows / Linux default: `http://localhost:4000`
- Override for a physical device or deployed server:
  ```bash
  flutter run --dart-define=API_BASE_URL=http://<YOUR_LAN_IP>:4000
  ```

## Setup & Run

1. Start the shared backend server from `voiceai-app-fullstack/voiceai-app/`:
   ```bash
   npm install
   npm run server
   ```
2. Generate platform folders if needed and fetch packages in `mobile_app/`:
   ```bash
   flutter create .
   flutter pub get
   flutter run
   ```
