package com.AI.Mock.Interiview.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.AI.Mock.Interiview.dto.InterviewDTO;
import com.AI.Mock.Interiview.entity.Interview;
import com.AI.Mock.Interiview.entity.Question;
import com.AI.Mock.Interiview.entity.User;
import com.AI.Mock.Interiview.repository.InterviewRepository;
import com.AI.Mock.Interiview.repository.QuestionRepository;
import com.AI.Mock.Interiview.repository.UserRepository;

@Service
public class InterviewService {

    @Autowired
    private InterviewRepository interviewRepository;

    @Autowired
    private QuestionRepository questionRepository;

    @Autowired
    private UserRepository userRepository;


    // ================= START INTERVIEW =================

    public Interview startInterview(InterviewDTO dto) {

        User user =
                userRepository.findById(dto.getUserId())
                        .orElse(null);

        if (user == null) {
            throw new RuntimeException("User not found");
        }

        Interview interview = new Interview();

        interview.setCompanyName(
                dto.getCompanyName()
        );

        interview.setJobRole(
                dto.getJobRole()
        );

        interview.setInterviewType(
                dto.getInterviewType()
        );

        interview.setInterviewDate(
                LocalDateTime.now()
        );

        interview.setUser(user);

        return interviewRepository.save(interview);
    }


    // ================= GET HISTORY =================

    public List<Interview> getInterviewHistory(
            Long userId) {

        return interviewRepository.findByUserId(userId);
    }


    // ================= GET COMPANY QUESTIONS =================

    public List<Question> getCompanyQuestions(
            String company) {

        return questionRepository
                .findByCompanyAndQuestionType(
                        company,
                        "COMPANY"
                );
    }
}