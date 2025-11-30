package com.test.websocket.model;

import lombok.Data;

@Data
public class DrawAction {
    private String userId;
    private String color;
    private int startX;
    private int startY;
    private int endX;
    private int endY;
    private String tool;      // brush, line, rect, circle, text, eraser
    private String text;      // for text tool
    private int width;        // brush size
    private int height;       // for shapes

}