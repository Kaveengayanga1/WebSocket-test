# 🎨 Real-Time Collaborative Whiteboard

A real-time collaborative whiteboard application built with WebSockets and STOMP protocol, allowing multiple users to draw simultaneously with live cursor tracking and undo functionality.

![Java](https://img.shields.io/badge/Java-21-orange)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.5.0-brightgreen)
![WebSocket](https://img.shields.io/badge/WebSocket-STOMP-blue)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow)

## ✨ Features

- **Real-time Collaboration**: Multiple users can draw simultaneously on the same canvas
- **Live Cursor Tracking**: See other users' cursors in real-time with unique colors
- **Multiple Drawing Tools**:
  - ✏️ Brush
  - 📏 Line
  - ⬜ Rectangle
  - ⭕ Circle
  - 📝 Text
  - 🧹 Eraser
- **Undo Functionality**: Undo last action (synchronized across all clients)
- **Customizable Settings**: Adjustable brush size and color picker
- **Responsive Canvas**: Automatically adjusts to container size

## 🏗️ Architecture

This project demonstrates:
- **WebSocket Communication**: Real-time bidirectional communication using Spring WebSocket
- **STOMP Protocol**: Message-oriented middleware protocol over WebSocket
- **Pub/Sub Pattern**: Message broker pattern for efficient one-to-many messaging
- **State Synchronization**: Consistent state across all connected clients

### System Architecture

```
┌─────────────┐         ┌─────────────┐
│  Client 1   │         │  Client 2   │
│  (Browser)  │         │  (Browser)  │
└──────┬──────┘         └──────┬──────┘
       │                       │
       └───────────┬───────────┘
                   │
         ┌─────────▼─────────┐
         │  WebSocket /ws    │
         │  (SockJS)         │
         └─────────┬─────────┘
                   │
         ┌─────────▼─────────┐
         │  STOMP Message    │
         │  Broker (/topic)  │
         └─────────┬─────────┘
                   │
    ┌──────────────┴──────────────┐
    │                             │
┌───▼────────┐           ┌────────▼───┐
│WhiteBoard  │           │  Cursor    │
│Controller  │           │ Controller │
└────────────┘           └────────────┘
```

For detailed architecture and message flow diagrams, see the [Diagrams](#-diagrams) section.

## 🛠️ Tech Stack

### Backend
- **Java 21**
- **Spring Boot 3.5.0**
- **Spring WebSocket**
- **STOMP Protocol**
- **Lombok** (for cleaner code)

### Frontend
- **HTML5 Canvas**
- **JavaScript (ES6)**
- **SockJS** (WebSocket client library)
- **STOMP.js** (STOMP protocol implementation)

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Java 21** or higher
- **Maven 3.6+**
- **Modern web browser** (Chrome, Firefox, Edge, Safari)
- **IDE** (IntelliJ IDEA, Eclipse, or VS Code recommended)

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/Kaveengayanga1/WebSocket-test.git
cd websocket-whiteboard/WebSocketTest
```

### 2. Build the Project

```bash
mvn clean install
```

### 3. Run the Application

```bash
mvn spring-boot:run
```

Or run the `Main.java` class directly from your IDE.

The server will start on `http://localhost:8080`

### 4. Open the Frontend

1. Open `frontend/index.html` in your web browser
   - You can use a local server (e.g., VS Code Live Server) or open directly
   - If opening directly, ensure CORS is properly configured

2. Open multiple browser windows/tabs to test collaboration

3. Start drawing and see real-time updates!

## 📁 Project Structure

```
WebSocketTest/
├── src/
│   └── main/
│       ├── java/
│       │   └── com/test/websocket/
│       │       ├── config/
│       │       │   └── WebSocketConfig.java      # WebSocket & STOMP configuration
│       │       ├── controller/
│       │       │   ├── WhiteBoardController.java # Handles drawing actions
│       │       │   └── CursorController.java     # Handles cursor updates
│       │       ├── model/
│       │       │   ├── DrawAction.java           # Drawing action model
│       │       │   └── Cursor.java               # Cursor position model
│       │       └── Main.java                     # Spring Boot application entry
│       └── resources/
│           └── application.properties             # Application configuration
├── frontend/
│   ├── index.html                                # Frontend HTML
│   └── whiteboard.js                            # Frontend JavaScript logic
├── pom.xml                                       # Maven dependencies
└── README.md                                     # This file
```

## 🔌 API Endpoints

### WebSocket Endpoint
- **Connection**: `ws://localhost:8080/ws` (via SockJS)

### STOMP Destinations

#### Application Destinations (Client → Server)
- `/app/draw` - Send drawing actions
  ```json
  {
    "tool": "brush",
    "color": "#000000",
    "startX": 100,
    "startY": 100,
    "endX": 200,
    "endY": 200,
    "width": 3
  }
  ```

- `/app/cursor` - Send cursor position
  ```json
  {
    "userId": "User123",
    "x": 150,
    "y": 150
  }
  ```

#### Topic Subscriptions (Server → Clients)
- `/topic/whiteboard` - Receive drawing actions and undo commands
- `/topic/cursor` - Receive cursor position updates

## 📊 Diagrams

This repository includes comprehensive diagrams to understand the system:

- **[Architecture Diagram](architecture-diagram.md)** - System components and connections
- **[Message Flow Diagram](message-flow-diagram.md)** - Sequence of messages between clients and server
- **[Activity Diagram](activity-diagram.md)** - Activity flow and user interactions

## 🎯 How It Works

1. **Connection**: Clients connect to the WebSocket endpoint using SockJS
2. **Subscription**: Clients subscribe to STOMP topics (`/topic/whiteboard`, `/topic/cursor`)
3. **Drawing**: When a user draws:
   - Frontend sends action to `/app/draw`
   - `WhiteBoardController` processes and broadcasts to `/topic/whiteboard`
   - All subscribed clients receive and render the action
4. **Cursor Tracking**: Mouse movements are sent to `/app/cursor` and broadcast to all clients
5. **Undo**: Undo command removes last action from stack and broadcasts to all clients


### CORS Configuration
CORS is configured in `WebSocketConfig.java` to allow connections from any origin. For production, restrict this to specific domains.

## 🙏 Acknowledgments

- Spring Framework team for excellent WebSocket support
- SockJS and STOMP.js developers
- HTML5 Canvas API

---

⭐ If you found this project helpful, please give it a star!

