package com.foodsave.service;

import com.foodsave.model.User;
import com.foodsave.repository.FoodDonationRepository;
import com.foodsave.repository.FoodRequestRepository;
import com.foodsave.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class UserService {
    private final UserRepository userRepo;
    private final FoodDonationRepository foodRepo;
    private final FoodRequestRepository requestRepo;

    public List<User> getAll() { return userRepo.findAll(); }

    public Map<String, Object> getStats() {
        long totalUsers = userRepo.count();
        long totalDonations = foodRepo.count();
        long totalRequests = requestRepo.count();
        long available = foodRepo.countByStatus(com.foodsave.model.FoodDonation.Status.available);
        long collected = foodRepo.countByStatus(com.foodsave.model.FoodDonation.Status.collected);
        return Map.of(
            "totalUsers", totalUsers,
            "totalDonations", totalDonations,
            "totalRequests", totalRequests,
            "availableDonations", available,
            "collectedDonations", collected,
            "mealsRescued", collected * 3,
            "co2Saved", collected * 2.5
        );
    }
}
