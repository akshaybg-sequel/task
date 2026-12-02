package com.example.teamtask.dto;

// GET /api/v1/users/me  →  the logged-in user's own details (never the password)
public class ProfileResponse {

    private Long id;
    private String name;
    private String username;
    private long totalTasks;
    private long completedTasks;

    public ProfileResponse(Long id, String name, String username, long totalTasks, long completedTasks) {
        this.id = id;
        this.name = name;
        this.username = username;
        this.totalTasks = totalTasks;
        this.completedTasks = completedTasks;
    }

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getUsername() {
        return username;
    }

    public long getTotalTasks() {
        return totalTasks;
    }

    public long getCompletedTasks() {
        return completedTasks;
    }
}
