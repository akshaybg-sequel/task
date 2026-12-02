package com.example.teamtask.service;

import com.example.teamtask.exception.TaskNotFoundException;
import com.example.teamtask.model.Task;
import com.example.teamtask.repository.TaskRepository;
import com.example.teamtask.repository.UserRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import com.example.teamtask.dto.TaskResponse;
import com.example.teamtask.dto.TaskRequest;
import com.example.teamtask.model.User;
import java.util.List;

// Every method takes the logged-in username and only touches that user's tasks.
// Someone else's task id → 404, exactly like a task that doesn't exist (we don't reveal it's there).
@Service
public class TaskService {

    private final TaskRepository taskRepository;
    private final UserRepository userRepository;

    public TaskService(TaskRepository taskRepository, UserRepository userRepository) {
        this.taskRepository = taskRepository;
        this.userRepository = userRepository;
    }

    public List<TaskResponse> getAllTasks(String username) {
        return taskRepository.findByUserUsername(username).stream()
                .map(this::toResponse)
                .toList();
    }

    public TaskResponse createTask(TaskRequest request, String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new UsernameNotFoundException("User not found: " + username));

        Task task = new Task();
        task.setTitle(request.getTitle());
        task.setCompleted(request.isCompleted());
        task.setUser(user);
        return toResponse(taskRepository.save(task));
    }

    public TaskResponse getTaskById(Long id, String username) {
        return toResponse(findOwnTask(id, username));
    }

    public TaskResponse updateTask(Long id, TaskRequest updatedTask, String username) {
        Task existingTask = findOwnTask(id, username);
        existingTask.setTitle(updatedTask.getTitle());
        existingTask.setCompleted(updatedTask.isCompleted());
        return toResponse(taskRepository.save(existingTask));
    }

    public void deleteTask(Long id, String username) {
        taskRepository.delete(findOwnTask(id, username));
    }

    public Page<TaskResponse> getTaskByCompleted(boolean completed, String username, Pageable pageable) {
        return taskRepository.findByUserUsernameAndCompleted(username, completed, pageable)
                .map(this::toResponse);
    }

    public Page<TaskResponse> searchTaskByTitle(String title, String username, Pageable pageable) {
        return taskRepository.findByUserUsernameAndTitleContainingIgnoreCase(username, title, pageable)
                .map(this::toResponse);
    }

    private Task findOwnTask(Long id, String username) {
        return taskRepository.findByIdAndUserUsername(id, username)
                .orElseThrow(() -> new TaskNotFoundException(id));
    }

    private TaskResponse toResponse(Task task) {
        return new TaskResponse(task.getId(), task.getTitle(), task.isCompleted(), task.getUser().getId());
    }
}
