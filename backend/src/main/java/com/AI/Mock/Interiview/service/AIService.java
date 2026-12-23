package com.AI.Mock.Interiview.service;

import org.springframework.stereotype.Service;

@Service
public class AIService {

    public String generateQuestion(String company, String skill) {

        return "AI Question for " + company + " on " + skill;
    }

    public String evaluateAnswer(String question, String answer) {

        return "AI Evaluation Result";
    }

}