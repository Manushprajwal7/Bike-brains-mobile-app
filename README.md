# Bike Brains - Mobile Application

Bike Brains is a React Native mobile application built with Expo, designed to provide a comprehensive cycling experience with features like route tracking, social sharing, and performance metrics.

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have the following installed on your development machine:

- [Node.js](https://nodejs.org/) (v18 or later)
- [npm](https://www.npmjs.com/) (comes with Node.js) or [Yarn](https://yarnpkg.com/)
- [Expo CLI](https://docs.expo.dev/get-started/installation/) (install globally)
- [Git](https://git-scm.com/)
- For iOS development: Xcode (Mac only)
- For Android development: Android Studio

### 🛠 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/bike-brains.git
   cd bike-brains
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory and add the following variables:
   ```env
   EXPO_PUBLIC_SUPABASE_URL=your_supabase_url
   EXPO_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Start the development server**
   ```bash
   npx expo start
   ```
   This will open the Expo developer tools in your browser.

### 📱 Running the App

#### On iOS Simulator
1. Make sure you have Xcode installed
2. Press `i` in the terminal where Expo is running

#### On Android Emulator
1. Make sure you have Android Studio installed and an emulator set up
2. Press `a` in the terminal where Expo is running

#### On Physical Device
1. Install the Expo Go app on your device
2. Scan the QR code shown in the terminal or in the Expo developer tools

### 🔧 Project Structure

```
bike-brains/
├── app/                 # Main application code
├── assets/              # Images, fonts, and other static files
├── components/          # Reusable UI components
├── constants/           # Constants and configuration
├── hooks/               # Custom React hooks
├── lib/                 # Utility functions and services
├── screens/             # Screen components
├── .gitignore
├── app.json            # Expo configuration
├── package.json        # Project dependencies
└── README.md           # This file
```

### 📦 Dependencies

- **Navigation**: `@react-navigation/native`, `@react-navigation/bottom-tabs`
- **State Management**: `zustand`
- **Authentication**: `@clerk/clerk-react`
- **Database**: `@supabase/supabase-js`
- **UI Components**: `react-native-reanimated`, `react-native-safe-area-context`
- **Icons**: `lucide-react-native`
- **Others**: `expo-av`, `expo-camera`, `expo-image`, etc.

### 🚀 Deployment

#### For iOS:
```bash
eas build --platform ios
```

#### For Android:
```bash
eas build --platform android
```

### 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### 📄 License

This project is licensed under the 0BSD License - see the [LICENSE](LICENSE) file for details.

### 🙏 Acknowledgments

- [Expo](https://expo.dev/) for the amazing development experience
- [React Native](https://reactnative.dev/) for the framework
- All contributors who have helped shape this project
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
