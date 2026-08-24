package com.foodsave.service;

import com.foodsave.dto.FoodDTO;
import com.foodsave.model.*;
import com.foodsave.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class FoodService {
    private final FoodDonationRepository foodRepo;
    private final UserRepository userRepo;

    public List<FoodDTO> getAll() {
        return foodRepo.findAll().stream().map(this::toDTO).toList();
    }

    public List<FoodDTO> getAvailable() {
        return foodRepo.findByStatus(FoodDonation.Status.available).stream().map(this::toDTO).toList();
    }

    public List<FoodDTO> getByDonor(String email) {
        User donor = userRepo.findByEmail(email).orElseThrow();
        return foodRepo.findByDonor(donor).stream().map(this::toDTO).toList();
    }

    public FoodDTO create(FoodDTO dto, String email) {
        User donor = userRepo.findByEmail(email).orElseThrow();
        FoodDonation food = FoodDonation.builder()
                .donor(donor).title(dto.getTitle()).description(dto.getDescription())
                .category(dto.getCategory()).quantity(dto.getQuantity()).unit(dto.getUnit())
                .expiryDate(dto.getExpiryDate()).location(dto.getLocation()).build();
        return toDTO(foodRepo.save(food));
    }

    public FoodDTO updateStatus(Long id, String status) {
        FoodDonation food = foodRepo.findById(id).orElseThrow();
        food.setStatus(FoodDonation.Status.valueOf(status));
        return toDTO(foodRepo.save(food));
    }

    public void delete(Long id) {
        foodRepo.deleteById(id);
    }

    private FoodDTO toDTO(FoodDonation f) {
        FoodDTO dto = new FoodDTO();
        dto.setId(f.getId()); dto.setTitle(f.getTitle()); dto.setDescription(f.getDescription());
        dto.setCategory(f.getCategory()); dto.setQuantity(f.getQuantity()); dto.setUnit(f.getUnit());
        dto.setExpiryDate(f.getExpiryDate()); dto.setLocation(f.getLocation());
        dto.setStatus(f.getStatus().name()); dto.setDonorName(f.getDonor().getName());
        dto.setCreatedAt(f.getCreatedAt());
        return dto;
    }
}
