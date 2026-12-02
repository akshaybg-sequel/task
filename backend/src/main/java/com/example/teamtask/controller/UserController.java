package com.example.teamtask.controller;

import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import com.example.teamtask.service.UserService;
import com.example.teamtask.dto.ProfileResponse;
import com.example.teamtask.dto.UserResponse;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.http.ResponseEntity;

// @AuthenticationPrincipal = the user the JWT filter logged in for this request.
// GET /users and /users/search were removed: they listed every user.
@RestController
@RequestMapping("/api/v1/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/me")
    public ProfileResponse getMe(@AuthenticationPrincipal UserDetails principal) {
        return userService.getProfile(principal.getUsername());
    }

    @GetMapping("/{id}")
    public UserResponse getUserById(@PathVariable Long id, @AuthenticationPrincipal UserDetails principal) {
        return userService.getUserById(id, principal.getUsername());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Long id, @AuthenticationPrincipal UserDetails principal) {
        userService.deleteUser(id, principal.getUsername());
        return ResponseEntity.noContent().build();
    }
}
