package com.foodsave.controller;

import com.foodsave.dto.RequestDTO;
import com.foodsave.service.RequestService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/requests")
@RequiredArgsConstructor
public class RequestController {
    private final RequestService requestService;

    @GetMapping
    public List<RequestDTO> getAll() { return requestService.getAll(); }

    @GetMapping("/my")
    public List<RequestDTO> getMy(Authentication auth) { return requestService.getByRecipient(auth.getName()); }

    @GetMapping("/donor")
    public List<RequestDTO> getDonor(Authentication auth) { return requestService.getByDonor(auth.getName()); }

    @PostMapping
    public ResponseEntity<RequestDTO> create(@RequestBody Map<String, Object> body, Authentication auth) {
        Long donationId = Long.valueOf(body.get("donationId").toString());
        String message = body.getOrDefault("message", "").toString();
        return ResponseEntity.ok(requestService.create(donationId, message, auth.getName()));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<RequestDTO> updateStatus(@PathVariable Long id, @RequestParam String status) {
        return ResponseEntity.ok(requestService.updateStatus(id, status));
    }
}
