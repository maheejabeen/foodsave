package com.foodsave;

import com.foodsave.model.*;
import com.foodsave.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import java.time.LocalDateTime;
import java.util.List;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {
    private final UserRepository userRepo;
    private final FoodDonationRepository foodRepo;
    private final PasswordEncoder encoder;

    @Override
    public void run(String... args) {
        if (userRepo.count() > 0) return;

        User donor = userRepo.save(User.builder().name("Alice Donor").email("donor@demo.com")
                .password(encoder.encode("password")).role(User.Role.donor).build());
        User recipient = userRepo.save(User.builder().name("Bob Recipient").email("recipient@demo.com")
                .password(encoder.encode("password")).role(User.Role.recipient).build());
        userRepo.save(User.builder().name("Admin User").email("admin@demo.com")
                .password(encoder.encode("password")).role(User.Role.admin).build());
        userRepo.save(User.builder().name("Analyst User").email("analyst@demo.com")
                .password(encoder.encode("password")).role(User.Role.analyst).build());

        foodRepo.saveAll(List.of(
            FoodDonation.builder().donor(donor).title("Fresh Vegetables").description("Assorted seasonal vegetables")
                .category("Vegetables").quantity(10).unit("kg").location("Downtown Community Center")
                .expiryDate(LocalDateTime.now().plusDays(3)).status(FoodDonation.Status.available).build(),
            FoodDonation.builder().donor(donor).title("Bread Loaves").description("Freshly baked bread")
                .category("Bakery").quantity(5).unit("loaves").location("North Side Bakery")
                .expiryDate(LocalDateTime.now().plusDays(1)).status(FoodDonation.Status.available).build(),
            FoodDonation.builder().donor(donor).title("Canned Goods").description("Assorted canned food items")
                .category("Canned Goods").quantity(20).unit("cans").location("West End Store")
                .expiryDate(LocalDateTime.now().plusDays(30)).status(FoodDonation.Status.reserved).build(),
            FoodDonation.builder().donor(donor).title("Cooked Rice").description("Freshly cooked white rice")
                .category("Cooked Meals").quantity(8).unit("kg").location("City Kitchen")
                .expiryDate(LocalDateTime.now().plusHours(12)).status(FoodDonation.Status.collected).build(),
            FoodDonation.builder().donor(donor).title("Fruit Basket").description("Mixed seasonal fruits")
                .category("Fruits").quantity(15).unit("kg").location("East Market")
                .expiryDate(LocalDateTime.now().plusDays(5)).status(FoodDonation.Status.available).build()
        ));
    }
}
