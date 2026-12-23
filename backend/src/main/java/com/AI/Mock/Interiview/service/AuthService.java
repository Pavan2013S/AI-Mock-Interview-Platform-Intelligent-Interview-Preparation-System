package com.AI.Mock.Interiview.service;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.AI.Mock.Interiview.dto.LoginRequest;
import com.AI.Mock.Interiview.dto.RegisterRequest;
import com.AI.Mock.Interiview.entity.User;
import com.AI.Mock.Interiview.repository.UserRepository;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    // Register User
    public String register(RegisterRequest request) {

        if (userRepository.existsByEmail(request.getEmail())) {
            return "Email Already Exists";
        }

        User user = new User();

        user.setFullName(request.getFullName());
        user.setEmail(request.getEmail());
        user.setMobile(request.getMobile());
        user.setEducation(request.getEducation());
        user.setSkill(request.getSkill());
        user.setPassword(request.getPassword());

        userRepository.save(user);

        return "Registration Successful";
    }

    // Login User
    public User login(LoginRequest request) {

        Optional<User> user = userRepository.findByEmail(request.getEmail());

        if (user.isEmpty()) {
            throw new RuntimeException("User Not Found");
        }

        if (!user.get().getPassword().equals(request.getPassword())) {
            throw new RuntimeException("Invalid Password");
        }

        return user.get();
    }
}