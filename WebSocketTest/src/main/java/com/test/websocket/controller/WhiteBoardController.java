package com.test.websocket.controller;

import com.test.websocket.model.DrawAction;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.stereotype.Controller;

import java.util.Stack;

@Controller
class WhiteBoardController {

    private final Stack<DrawAction> undoStack = new Stack<>();

    @MessageMapping("/draw")
    @SendTo("/topic/whiteboard")
    public DrawAction draw(DrawAction action) {
        undoStack.push(action);
        return action;
    }

    @MessageMapping("/undo")
    @SendTo("/topic/whiteboard")
    public UndoResponse undo() {
        if (!undoStack.isEmpty()) {
            undoStack.pop();
        }
        // Client listens: redraw entire history
        return new UndoResponse("UNDO");
    }
}

class UndoResponse {
    public String type;

    public UndoResponse(String type) {
        this.type = type;
    }
}
