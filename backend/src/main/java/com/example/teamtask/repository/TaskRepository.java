package com.example.teamtask.repository;

import com.example.teamtask.model.Task;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

// Every query is filtered by the owner's username, so a user only ever reads their own tasks.
public interface TaskRepository extends JpaRepository<Task, Long> {

    List<Task> findByUserUsername(String username);

    // Empty when the task doesn't exist OR belongs to someone else (both become 404)
    Optional<Task> findByIdAndUserUsername(Long id, String username);

    Page<Task> findByUserUsernameAndCompleted(String username, boolean completed, Pageable pageable);

    Page<Task> findByUserUsernameAndTitleContainingIgnoreCase(String username, String title, Pageable pageable);

    long countByUserId(Long userId);

    long countByUserIdAndCompleted(Long userId, boolean completed);
}
