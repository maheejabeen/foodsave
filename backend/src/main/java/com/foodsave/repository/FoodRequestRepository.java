package com.foodsave.repository;

import com.foodsave.model.FoodRequest;
import com.foodsave.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface FoodRequestRepository extends JpaRepository<FoodRequest, Long> {
    List<FoodRequest> findByRecipient(User recipient);
    List<FoodRequest> findByDonation_Donor(User donor);
    boolean existsByRecipientAndDonation_Id(User recipient, Long donationId);
}
