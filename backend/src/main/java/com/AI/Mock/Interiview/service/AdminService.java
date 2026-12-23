package com.AI.Mock.Interiview.service;

import java.util.HashMap;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.AI.Mock.Interiview.repository.CompanyRepository;
import com.AI.Mock.Interiview.repository.InterviewRepository;
import com.AI.Mock.Interiview.repository.QuestionRepository;
import com.AI.Mock.Interiview.repository.UserRepository;

@Service
public class AdminService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private CompanyRepository companyRepository;

    @Autowired
    private InterviewRepository interviewRepository;

    @Autowired
    private QuestionRepository questionRepository;


    public Map<String, Long> getDashboardStats() {

        Map<String, Long> stats = new HashMap<>();

        stats.put("users", userRepository.count());

        stats.put("companies", companyRepository.count());

        stats.put("interviews", interviewRepository.count());

        stats.put("questions", questionRepository.count());

        // Until Resume entity is created
        stats.put("resumes", 0L);

        return stats;
    }
}