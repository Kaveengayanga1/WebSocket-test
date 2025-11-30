# WebSocket Whiteboard - Architecture Diagram

```mermaid
graph TB
    subgraph "Client 1"
        C1[🌐 Browser 1<br/>HTML5 Canvas]
        C1JS[📜 JavaScript<br/>SockJS + STOMP.js]
        C1 --> C1JS
    end
    
    subgraph "Client 2"
        C2[🌐 Browser 2<br/>HTML5 Canvas]
        C2JS[📜 JavaScript<br/>SockJS + STOMP.js]
        C2 --> C2JS
    end
    
    subgraph "Spring Boot Server"
        WS[🔌 WebSocket Endpoint<br/>/ws<br/>SockJS]
        MB[📡 STOMP Message Broker<br/>Simple Broker<br/>/topic]
        WC[🎨 WhiteBoardController<br/>@MessageMapping<br/>/app/draw, /app/undo]
        CC[🖱️ CursorController<br/>@MessageMapping<br/>/app/cursor]
        
        WS -->|"Route Messages"| WC
        WS -->|"Route Messages"| CC
        WC -->|"@SendTo<br/>/topic/whiteboard"| MB
        CC -->|"@SendTo<br/>/topic/cursor"| MB
    end
    
    C1JS -->|"1. WebSocket<br/>Connection"| WS
    C2JS -->|"1. WebSocket<br/>Connection"| WS
    
    C1JS -.->|"2. Subscribe<br/>/topic/whiteboard<br/>/topic/cursor"| MB
    C2JS -.->|"2. Subscribe<br/>/topic/whiteboard<br/>/topic/cursor"| MB
    
    C1JS -->|"3. Send<br/>/app/draw"| WC
    C1JS -->|"3. Send<br/>/app/cursor"| CC
    C1JS -->|"3. Send<br/>/app/undo"| WC
    
    C2JS -->|"3. Send<br/>/app/draw"| WC
    C2JS -->|"3. Send<br/>/app/cursor"| CC
    C2JS -->|"3. Send<br/>/app/undo"| WC
    
    MB -.->|"4. Broadcast<br/>/topic/whiteboard"| C1JS
    MB -.->|"4. Broadcast<br/>/topic/cursor"| C1JS
    MB -.->|"4. Broadcast<br/>/topic/whiteboard"| C2JS
    MB -.->|"4. Broadcast<br/>/topic/cursor"| C2JS
    
    style C1 fill:#e1f5ff
    style C2 fill:#e1f5ff
    style WS fill:#fff4e6
    style MB fill:#ffe6e6
    style WC fill:#e6ffe6
    style CC fill:#e6ffe6
```

## Components

- **🌐 Browser Clients**: Two users accessing the whiteboard via HTML5 Canvas
- **📜 JavaScript**: Frontend using SockJS and STOMP.js for WebSocket communication
- **🔌 WebSocket Endpoint**: Spring Boot WebSocket endpoint at `/ws` with SockJS fallback
- **📡 STOMP Message Broker**: Simple in-memory message broker for pub/sub messaging on `/topic`
- **🎨 WhiteBoardController**: Handles drawing actions via `@MessageMapping` (`/app/draw`, `/app/undo`)
- **🖱️ CursorController**: Handles cursor position updates via `@MessageMapping` (`/app/cursor`)

## Message Flow (Numbered Steps)

1. **WebSocket Connection**: Clients establish WebSocket connection via SockJS to `/ws` endpoint
2. **Subscription**: Clients subscribe to STOMP topics (`/topic/whiteboard`, `/topic/cursor`)
3. **Send Messages**: Clients send messages to application destinations (`/app/draw`, `/app/cursor`, `/app/undo`)
4. **Broadcast**: Message Broker broadcasts messages to all subscribed clients

## Arrow Types

- **Solid arrows (→)**: Direct WebSocket connections and message routing
- **Dashed arrows (-.->)**: Pub/Sub topic subscriptions and broadcasts

