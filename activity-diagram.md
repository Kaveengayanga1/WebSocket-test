# WebSocket Whiteboard - Activity Diagram

```mermaid
flowchart TD
    Start([🚀 Start Application]) --> Connect[🔌 Connect to WebSocket<br/>/ws endpoint]
    Connect --> Subscribe[📡 Subscribe to Topics<br/>/topic/whiteboard<br/>/topic/cursor]
    Subscribe --> Wait{⏳ Wait for User Action}
    
    Wait -->|User Draws| Draw[✏️ User Draws on Canvas]
    Draw --> SendDraw[📤 Send /app/draw<br/>with DrawAction]
    SendDraw --> ServerProcess[🖥️ Server Processes<br/>WhiteBoardController]
    ServerProcess --> Broadcast[📢 Broadcast to<br/>/topic/whiteboard]
    Broadcast --> UpdateCanvas[🎨 All Clients<br/>Update Canvas]
    UpdateCanvas --> Wait
    
    Wait -->|Mouse Moves| MoveCursor[🖱️ Mouse Moves]
    MoveCursor --> SendCursor[📤 Send /app/cursor<br/>with Cursor position]
    SendCursor --> ServerCursor[🖥️ Server Processes<br/>CursorController]
    ServerCursor --> BroadcastCursor[📢 Broadcast to<br/>/topic/cursor]
    BroadcastCursor --> UpdateCursors[👆 All Clients<br/>Update Cursor Display]
    UpdateCursors --> Wait
    
    Wait -->|User Clicks Undo| Undo[↩️ User Clicks Undo]
    Undo --> SendUndo[📤 Send /app/undo]
    SendUndo --> ServerUndo[🖥️ Server Processes<br/>Pop from undoStack]
    ServerUndo --> BroadcastUndo[📢 Broadcast UNDO<br/>to /topic/whiteboard]
    BroadcastUndo --> RedrawCanvas[🔄 All Clients<br/>Redraw Canvas]
    RedrawCanvas --> Wait
    
    Wait -->|User Disconnects| Disconnect[🔌 Disconnect WebSocket]
    Disconnect --> End([🏁 End])
    
    style Start fill:#e1f5ff
    style Connect fill:#fff4e6
    style Subscribe fill:#fff4e6
    style Draw fill:#e6ffe6
    style SendDraw fill:#ffe6e6
    style ServerProcess fill:#f0e6ff
    style Broadcast fill:#ffe6e6
    style UpdateCanvas fill:#e6ffe6
    style MoveCursor fill:#e6ffe6
    style SendCursor fill:#ffe6e6
    style ServerCursor fill:#f0e6ff
    style BroadcastCursor fill:#ffe6e6
    style UpdateCursors fill:#e6ffe6
    style Undo fill:#e6ffe6
    style SendUndo fill:#ffe6e6
    style ServerUndo fill:#f0e6ff
    style BroadcastUndo fill:#ffe6e6
    style RedrawCanvas fill:#e6ffe6
    style Disconnect fill:#ffe6e6
    style End fill:#e1f5ff
    style Wait fill:#fff9e6
```

## Activity Flow

### Initial Setup
1. **Start Application**: Client application loads
2. **Connect to WebSocket**: Establishes connection to `/ws` endpoint
3. **Subscribe to Topics**: Subscribes to `/topic/whiteboard` and `/topic/cursor`

### Main Loop - User Actions

The application enters a continuous loop waiting for user actions:

#### Drawing Action
- User draws on canvas
- Send drawing action to `/app/draw`
- Server processes via WhiteBoardController
- Broadcasts to all clients via `/topic/whiteboard`
- All clients update their canvas

#### Cursor Movement
- Mouse moves on canvas
- Send cursor position to `/app/cursor`
- Server processes via CursorController
- Broadcasts to all clients via `/topic/cursor`
- All clients update cursor display

#### Undo Action
- User clicks undo button
- Send undo command to `/app/undo`
- Server processes and pops from undoStack
- Broadcasts UNDO message to `/topic/whiteboard`
- All clients redraw canvas (excluding last action)

### Termination
- User disconnects WebSocket
- Application ends

## Key Features

- **Continuous Loop**: Application continuously waits for user actions
- **Real-time Updates**: All actions are immediately broadcast to all connected clients
- **State Synchronization**: Undo functionality maintains consistent state across clients
- **Multiple Action Types**: Supports drawing, cursor tracking, and undo operations

