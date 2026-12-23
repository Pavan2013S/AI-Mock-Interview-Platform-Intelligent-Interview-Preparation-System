package com.AI.Mock.Interiview.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.AI.Mock.Interiview.entity.User;
import com.AI.Mock.Interiview.repository.UserRepository;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:5173")
public class UserController {

    private final UserRepository userRepository;

    public UserController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // ================= USER PROFILE =================

    // GET USER PROFILE
    @GetMapping("/{id}")
    public ResponseEntity<?> getUser(@PathVariable Long id) {

        return userRepository.findById(id)
                .map(user -> ResponseEntity.ok(user))
                .orElseGet(() ->
                        ResponseEntity.notFound().build()
                );
    }


    // UPDATE USER PROFILE
    @PutMapping("/{id}")
    public ResponseEntity<?> updateUser(
            @PathVariable Long id,
            @RequestBody User updatedUser) {

        return userRepository.findById(id)
                .map(user -> {

                    user.setFullName(updatedUser.getFullName());
                    user.setEmail(updatedUser.getEmail());
                    user.setMobile(updatedUser.getMobile());
                    user.setEducation(updatedUser.getEducation());
                    user.setSkill(updatedUser.getSkill());

                    User savedUser = userRepository.save(user);

                    return ResponseEntity.ok(savedUser);
                })
                .orElseGet(() ->
                        ResponseEntity.notFound().build()
                );
    }


    // ================= ADMIN USER MANAGEMENT =================

    // GET ALL USERS
    @GetMapping
    public ResponseEntity<List<User>> getAllUsers() {

        List<User> users = userRepository.findAll();

        return ResponseEntity.ok(users);
    }


    // DELETE USER
    @DeleteMapping("/{id}/delete")
    public ResponseEntity<?> deleteUser(@PathVariable Long id) {

        if (!userRepository.existsById(id)) {

            return ResponseEntity
                    .notFound()
                    .build();
        }

        userRepository.deleteById(id);

        return ResponseEntity.ok(
                "User deleted successfully"
        );
    }


    // GET TOTAL USER COUNT
    @GetMapping("/count")
    public ResponseEntity<Long> getUserCount() {

        long count = userRepository.count();

        return ResponseEntity.ok(count);
    }
}