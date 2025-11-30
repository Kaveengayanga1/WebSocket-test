package com.test.websocket.model;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class Cursor {
    private String userId; // unique per user
    private int x;
    private int y;
}
