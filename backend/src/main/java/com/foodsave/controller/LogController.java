package com.foodsave.controller;

import com.foodsave.model.ActivityLog;
import com.foodsave.service.ActivityLogService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/logs")
@RequiredArgsConstructor
public class LogController {
    private final ActivityLogService logService;

    @GetMapping
    public List<ActivityLog> getRecent(@RequestParam(defaultValue = "50") int limit) {
        return logService.getRecent(limit);
    }
}
