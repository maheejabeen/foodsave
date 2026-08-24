package com.foodsave.repository;

import com.foodsave.model.FoodDonation;
import com.foodsave.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface FoodDonationRepository extends JpaRepository<FoodDonation, Long> {
    List<FoodDonation> findByDonor(User donor);
    List<FoodDonation> findByStatus(FoodDonation.Status status);
    long countByStatus(FoodDonation.Status status);
}
