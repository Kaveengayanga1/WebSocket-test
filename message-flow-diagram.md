# WebSocket Whiteboard - Message Flow Diagram

```mermaid
sequenceDiagram
    participant C1 as 🌐 Client 1<br/>(Browser)
    participant C2 as 🌐 Client 2<br/>(Browser)
    participant WS as 🔌 WebSocket<br/>Endpoint /ws
    participant MB as 📡 STOMP<br/>Message Broker
    participant WC as 🎨 WhiteBoard<br/>Controller
    participant CC as 🖱️ Cursor<br/>Controller
    
    Note over C1,C2: Initial Connection Phase
    C1->>WS: SockJS Connection Request
    WS-->>C1: WebSocket Established
    C2->>WS: SockJS Connection Request
    WS-->>C2: WebSocket Established
    
    Note over C1,MB: Subscription Phase
    C1->>MB: Subscribe to /topic/whiteboard
    C1->>MB: Subscribe to /topic/cursor
    C2->>MB: Subscribe to /topic/whiteboard
    C2->>MB: Subscribe to /topic/cursor
    
    Note over C1,C2: Drawing Action Flow
    C1->>C1: User draws on canvas
    C1->>WC: Send /app/draw<br/>{tool, color, coordinates}
    WC->>WC: Push to undoStack
    WC->>MB: @SendTo /topic/whiteboard
    MB-->>C1: Broadcast DrawAction
    MB-->>C2: Broadcast DrawAction
    C1->>C1: Render on canvas
    C2->>C2: Render on canvas
    
    Note over C1,C2: Cursor Tracking Flow
    C1->>C1: Mouse moves
    C1->>CC: Send /app/cursor<br/>{userId, x, y}
    CC->>MB: @SendTo /topic/cursor
    MB-->>C1: Broadcast Cursor
    MB-->>C2: Broadcast Cursor
    C1->>C1: Update own cursor
    C2->>C2: Display Client 1's cursor
    
    Note over C1,C2: Undo Action Flow
    C1->>C1: User clicks Undo
    C1->>WC: Send /app/undo
    WC->>WC: Pop from undoStack
    WC->>MB: @SendTo /topic/whiteboard<br/>{type: "UNDO"}
    MB-->>C1: Broadcast UndoResponse
    MB-->>C2: Broadcast UndoResponse
    C1->>C1: Redraw canvas<br/>(remove last action)
    C2->>C2: Redraw canvas<br/>(remove last action)
    
    Note over C1,C2: Continuous Real-time Updates
    loop Every Mouse Move
        C1->>CC: /app/cursor (position)
        CC->>MB: Broadcast to /topic/cursor
        MB-->>C2: Real-time cursor update
    end
```

## Message Types

### 1. **Connection Messages**
- SockJS WebSocket handshake
- STOMP CONNECT frame

### 2. **Subscription Messages**
- `SUBSCRIBE /topic/whiteboard` - Receives all drawing actions
- `SUBSCRIBE /topic/cursor` - Receives all cursor positions

### 3. **Drawing Messages**
- **Send**: `SEND /app/draw` with DrawAction payload
- **Receive**: Message from `/topic/whiteboard` with DrawAction
- **Payload**: `{tool, color, startX, startY, endX, endY, width}`

### 4. **Cursor Messages**
- **Send**: `SEND /app/cursor` with Cursor payload
- **Receive**: Message from `/topic/cursor` with Cursor
- **Payload**: `{userId, x, y}`

### 5. **Undo Messages**
- **Send**: `SEND /app/undo` (empty payload)
- **Receive**: Message from `/topic/whiteboard` with `{type: "UNDO"}`
- **Action**: All clients redraw canvas excluding last action

## Key Features

- **Real-time Synchronization**: All drawing actions are immediately broadcast to all connected clients
- **Cursor Tracking**: Live cursor positions visible to all users
- **State Management**: Undo functionality maintains state across all clients
- **Pub/Sub Pattern**: STOMP message broker enables efficient one-to-many messaging

