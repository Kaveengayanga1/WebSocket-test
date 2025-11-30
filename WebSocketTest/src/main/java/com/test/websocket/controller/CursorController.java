package com.test.websocket.controller;

import com.test.websocket.model.Cursor;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.stereotype.Controller;

@Controller
public class CursorController {

    @MessageMapping("/cursor")
    @SendTo("/topic/cursor")
    public Cursor updateCursor(Cursor cursor) {
        return cursor; // broadcast cursor position to all clients
    }
}
