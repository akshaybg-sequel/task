package com.example.teamtask.controller;

import com.example.teamtask.service.TaskService;
import com.example.teamtask.dto.TaskResponse;
import com.example.teamtask.dto.TaskRequest;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

// Every endpoint works on the logged-in user's tasks only.
// GET /tasks/user/{userId} was removed: it let anyone read another user's tasks.
@RestController
@RequestMapping("/api/v1/tasks")
public class TaskController {

    private final TaskService taskService;

    public TaskController(TaskService taskService) {
        this.taskService = taskService;
    }

    @GetMapping
    public List<TaskResponse> getTasks(@AuthenticationPrincipal UserDetails principal) {
        return taskService.getAllTasks(principal.getUsername());
    }

    @PostMapping
    public TaskResponse createTask(@Valid @RequestBody TaskRequest request,
                                   @AuthenticationPrincipal UserDetails principal) {
        return taskService.createTask(request, principal.getUsername());
    }

    @GetMapping("/completed")
    public Page<TaskResponse> getTaskByCompleted(@RequestParam boolean completed, Pageable pageable,
                                                 @AuthenticationPrincipal UserDetails principal) {
        return taskService.getTaskByCompleted(completed, principal.getUsername(), pageable);
    }

    @GetMapping("/search")
    public Page<TaskResponse> searchTaskByTitle(@RequestParam String title, Pageable pageable,
                                                @AuthenticationPrincipal UserDetails principal) {
        return taskService.searchTaskByTitle(title, principal.getUsername(), pageable);
    }

    @GetMapping("/{id}")
    public ResponseEntity<TaskResponse> getTaskById(@PathVariable Long id,
                                                    @AuthenticationPrincipal UserDetails principal) {
        return ResponseEntity.ok(taskService.getTaskById(id, principal.getUsername()));
    }

    @PutMapping("/{id}")
    public ResponseEntity<TaskResponse> updateTask(@PathVariable Long id,
                                                   @Valid @RequestBody TaskRequest updatedTask,
                                                   @AuthenticationPrincipal UserDetails principal) {
        return ResponseEntity.ok(taskService.updateTask(id, updatedTask, principal.getUsername()));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTask(@PathVariable Long id,
                                           @AuthenticationPrincipal UserDetails principal) {
        taskService.deleteTask(id, principal.getUsername());
        return ResponseEntity.noContent().build();
    }
}
