package com.example.teamtask.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

// No userId: the owner is always the logged-in user (taken from the JWT), never from the request body.
public class TaskRequest {

    @NotBlank(message = "Title must not be empty")
    @Size(min = 3, max = 100, message = "Title must contain at least 3 characters")
    private String title;

    private boolean completed;

    public TaskRequest() {
    }

    public TaskRequest(String title, boolean completed) {
        this.title = title;
        this.completed = completed;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public boolean isCompleted() {
        return completed;
    }

    public void setCompleted(boolean completed) {
        this.completed = completed;
    }
}
