package com.AI.Mock.Interiview.controller;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.AI.Mock.Interiview.service.AdminService;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "http://localhost:5173")
public class AdminController {

    private final String ADMIN_EMAIL = "admin@gmail.com";
    private final String ADMIN_PASSWORD = "admin123";

    @Autowired
    private AdminService adminService;


    // ================= ADMIN LOGIN =================

    @PostMapping("/login")
    public String login(@RequestBody AdminLoginRequest request) {

        if (ADMIN_EMAIL.equals(request.getEmail())
                && ADMIN_PASSWORD.equals(request.getPassword())) {

            return "Admin Login Successful";
        }

        return "Invalid Admin Credentials";
    }


    // ================= ADMIN DASHBOARD =================

    @GetMapping("/dashboard")
    public String dashboard() {

        return "Welcome Admin";
    }


    // ================= DASHBOARD STATISTICS =================

    @GetMapping("/stats")
    public Map<String, Long> getDashboardStats() {

        return adminService.getDashboardStats();
    }


    // ================= LOGIN DTO =================

    public static class AdminLoginRequest {

        private String email;
        private String password;

        public String getEmail() {
            return email;
        }

        public void setEmail(String email) {
            this.email = email;
        }

        public String getPassword() {
            return password;
        }

        public void setPassword(String password) {
            this.password = password;
        }
    }
}