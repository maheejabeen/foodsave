package com.foodsave.service;

import com.foodsave.dto.RequestDTO;
import com.foodsave.model.*;
import com.foodsave.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class RequestService {
    private final FoodRequestRepository requestRepo;
    private final FoodDonationRepository foodRepo;
    private final UserRepository userRepo;

    public RequestDTO create(Long donationId, String message, String email) {
        User recipient = userRepo.findByEmail(email).orElseThrow();
        FoodDonation donation = foodRepo.findById(donationId).orElseThrow();
        if (requestRepo.existsByRecipientAndDonation_Id(recipient, donationId))
            throw new RuntimeException("Already requested");
        FoodRequest req = FoodRequest.builder()
                .recipient(recipient).donation(donation).message(message).build();
        return toDTO(requestRepo.save(req));
    }

    public List<RequestDTO> getByRecipient(String email) {
        User recipient = userRepo.findByEmail(email).orElseThrow();
        return requestRepo.findByRecipient(recipient).stream().map(this::toDTO).toList();
    }

    public List<RequestDTO> getByDonor(String email) {
        User donor = userRepo.findByEmail(email).orElseThrow();
        return requestRepo.findByDonation_Donor(donor).stream().map(this::toDTO).toList();
    }

    public List<RequestDTO> getAll() {
        return requestRepo.findAll().stream().map(this::toDTO).toList();
    }

    public RequestDTO updateStatus(Long id, String status) {
        FoodRequest req = requestRepo.findById(id).orElseThrow();
        req.setStatus(FoodRequest.Status.valueOf(status));
        if (status.equals("approved")) {
            req.getDonation().setStatus(FoodDonation.Status.reserved);
            foodRepo.save(req.getDonation());
        }
        return toDTO(requestRepo.save(req));
    }

    private RequestDTO toDTO(FoodRequest r) {
        RequestDTO dto = new RequestDTO();
        dto.setId(r.getId()); dto.setDonationId(r.getDonation().getId());
        dto.setDonationTitle(r.getDonation().getTitle());
        dto.setRecipientName(r.getRecipient().getName());
        dto.setStatus(r.getStatus().name()); dto.setMessage(r.getMessage());
        dto.setCreatedAt(r.getCreatedAt());
        return dto;
    }
}
