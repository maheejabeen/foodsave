package com.foodsave.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import java.time.LocalDateTime;

@Data
public class FoodDTO {
    private Long id;
    @NotBlank private String title;
    private String description;
    @NotBlank private String category;
    @NotNull  private Integer quantity;
    @NotBlank private String unit;
    @NotNull  private LocalDateTime expiryDate;
    @NotBlank private String location;
    private String status;
    private String donorName;
    private LocalDateTime createdAt;
}
