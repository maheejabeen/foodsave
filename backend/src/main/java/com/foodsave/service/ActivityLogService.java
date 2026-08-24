package com.foodsave.service;

import com.foodsave.model.ActivityLog;
import com.foodsave.repository.ActivityLogRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ActivityLogService {
    private final ActivityLogRepository logRepo;

    public List<ActivityLog> getRecent(int limit) {
        return logRepo.findAllByOrderByCreatedAtDesc(PageRequest.of(0, limit));
    }

    public void log(String action, String details) {
        logRepo.save(ActivityLog.builder().action(action).details(details).build());
    }
}
