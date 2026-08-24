package com.foodsave.controller;

import com.foodsave.model.User;
import com.foodsave.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {
    private final UserService userService;

    @GetMapping
    public List<User> getAll() { return userService.getAll(); }

    @GetMapping("/stats")
    public Map<String, Object> getStats() { return userService.getStats(); }
}
