package com.AI.Mock.Interiview.ai;

import org.springframework.stereotype.Service;

@Service
public class InterviewEvaluator {

    public String evaluateInterview(String answers) {

        if(answers == null || answers.isBlank()) {

            return "No Answers Submitted.";

        }

        return """
                AI Interview Report

                Technical Knowledge : 8/10

                Communication : 7/10

                Confidence : 8/10

                Problem Solving : 7/10

                Overall Score : 80/100

                Feedback :

                Good understanding of Java and Spring Boot.

                Improve Communication Skills.

                Practice DSA Questions.
                """;
    }

}