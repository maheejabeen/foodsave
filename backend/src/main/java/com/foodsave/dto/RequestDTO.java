package com.foodsave.dto;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class RequestDTO {
    private Long id;
    private Long donationId;
    private String donationTitle;
    private String recipientName;
    private String status;
    private String message;
    private LocalDateTime createdAt;
}
