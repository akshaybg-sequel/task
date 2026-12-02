package com.example.teamtask.service;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import com.example.teamtask.model.User;
import com.example.teamtask.repository.TaskRepository;
import com.example.teamtask.repository.UserRepository;
import com.example.teamtask.dto.ProfileResponse;
import com.example.teamtask.dto.UserResponse;
import com.example.teamtask.exception.UserNotFoundException;

// A user can only see or delete themselves. Any other id → 404 (we don't reveal that the user exists).
@Service
public class UserService {
    private final UserRepository userRepository;
    private final TaskRepository taskRepository;

    public UserService(UserRepository userRepository, TaskRepository taskRepository) {
        this.userRepository = userRepository;
        this.taskRepository = taskRepository;
    }

    public ProfileResponse getProfile(String username) {
        User user = findByUsername(username);
        long total = taskRepository.countByUserId(user.getId());
        long completed = taskRepository.countByUserIdAndCompleted(user.getId(), true);
        return new ProfileResponse(user.getId(), user.getName(), user.getUsername(), total, completed);
    }

    public UserResponse getUserById(Long id, String username) {
        User me = findSelf(id, username);
        return new UserResponse(me.getId(), me.getName());
    }

    public void deleteUser(Long id, String username) {
        userRepository.delete(findSelf(id, username));
    }

    private User findSelf(Long id, String username) {
        User me = findByUsername(username);
        if (!me.getId().equals(id)) {
            throw new UserNotFoundException(id);
        }
        return me;
    }

    private User findByUsername(String username) {
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new UsernameNotFoundException("User not found: " + username));
    }
}
