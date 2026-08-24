package com.foodsave.controller;

import com.foodsave.dto.FoodDTO;
import com.foodsave.service.FoodService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/food")
@RequiredArgsConstructor
public class FoodController {
    private final FoodService foodService;

    @GetMapping
    public List<FoodDTO> getAll() { return foodService.getAll(); }

    @GetMapping("/available")
    public List<FoodDTO> getAvailable() { return foodService.getAvailable(); }

    @GetMapping("/my")
    public List<FoodDTO> getMy(Authentication auth) { return foodService.getByDonor(auth.getName()); }

    @PostMapping
    public ResponseEntity<FoodDTO> create(@Valid @RequestBody FoodDTO dto, Authentication auth) {
        return ResponseEntity.ok(foodService.create(dto, auth.getName()));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<FoodDTO> updateStatus(@PathVariable Long id, @RequestParam String status) {
        return ResponseEntity.ok(foodService.updateStatus(id, status));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        foodService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
