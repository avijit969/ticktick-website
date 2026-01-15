# TickTick 📝

A modern, offline-first, real-time reminder application built with **React Native (Expo)** and **InstantDB**. Experience seamless synchronization, magic code authentication, and a stunning, premium user interface.

![TickTick Banner](https://via.placeholder.com/1200x600/4f46e5/ffffff?text=TickTick+Reminders)

## ✨ Features

### 🚀 Core
*   **Real-time Sync**: Todos and Folders update instantly across all connected devices using [InstantDB](https://instantdb.com).
*   **Offline-First**: Works completely offline and syncs when connection is restored.
*   **Magic Code Auth**: Secure and passwordless login via Email Magic Codes.
*   **Cross-Platform**: Runs beautifully on Android, iOS, and Web.

### 🎨 User Interface & Experience
*   **Modern Design**: Premium aesthetics with smooth animations using `react-native-reanimated`.
*   **Dark/Light Mode**: Fully supported theme switching with manual toggle.
*   **Custom Alerts**: Beautiful, non-intrusive confirmation and status modals.
*   **Grid & List Views**: View your folders in a rich grid layout or a compact list.

### 📋 Task Management
*   **Smart Lists**:
    *   **Today's View**: Focus on what needs to be done today.
    *   **Prioritization**: Set High, Medium, or Low priority for tasks.
*   **Folders**: Organize tasks into color-coded folders.
    *   Create, Edit, Delete folders.
    *   Track progress within each folder.
*   **Reminders**:
    *   Set recurring or one-time reminders (30m, 1h, Daily).
    *   Receive local push notifications so you never miss a task.
*   **Stats Dashboard**: Visual breakdown of your productivity (Total, Completed, Pending, Success Rate).

### 👤 Profile
*   **Avatar Management**: Upload and sync profile pictures via InstantDB Storage.
*   **Settings**: Manage app preferences and account security.

## 🛠️ Tech Stack

*   **Frontend**: React Native, Expo (SDK 52), Expo Router
*   **Language**: TypeScript
*   **Backend & Database**: InstantDB (Graph-based, Real-time)
*   **Storage**: InstantDB Storage
*   **State Management**: React Context + InstantDB Optimistic Updates
*   **Styling**: StyleSheet + React Native Reanimated

## 🚀 Getting Started

### Prerequisites

*   Node.js (LTS recommended)
*   npm or bun
*   Expo Go app on your mobile device (or an Android/iOS Simulator)

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/avijit969/ticktick.git
    cd ticktick
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Environment Setup**
    Create a `.env` file in the root directory and add your InstantDB App ID.
    ```env
    EXPO_PUBLIC_INSTANT_APP_ID=your_instantdb_app_id
    ```
    > You can get your App ID from the [InstantDB Dashboard](https://instantdb.com/dash).

4.  **Start the App**
    ```bash
    npx expo start
    ```
    Scan the QR code with your phone or press `a` for Android Emulator / `i` for iOS Simulator.

## 🗄️ Database & Schema

This project uses **InstantDB** for backend logic.

*   **Schema**: Defined in `instant.schema.ts`.
    *   `$users`: User profiles with avatar links.
    *   `todos`: Tasks with priority, reminders, and completion status.
    *   `folders`: Collections of tasks with color coding.
    *   `$files`: Storage for user avatars.
*   **Permissions**: Defined in `instant.perms.ts`. Secured so users can only access their own data.

### Deploying Schema & Perms
If you are modifying the schema:
```bash
# Push Schema
npx instant-cli push schema

# Push Permissions
npx instant-cli push perms
```

## 📱 Screens Structure

| Screen | Description |
|:---:|:---|
| **Home** | Daily dashboard with progress summary, quick add, and list of today's tasks. |
| **Folders** | Visual grid/list of task collections. Create and manage color-coded folders. |
| **Folder Detail** | Drill down into a specific folder to manage context-specific tasks. |
| **Profile** | User stats, avatar upload, dark mode toggle, and account settings. |

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.
