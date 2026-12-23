package com.AI.Mock.Interiview.ai;

import org.springframework.stereotype.Service;

@Service
public class ResumeAnalyzer {

    public String analyzeResume(String resumeText) {

        if(resumeText == null || resumeText.isBlank()) {

            return "Resume is Empty.";

        }

        return """
                Resume Analysis

                Skills Detected

                ✔ Java

                ✔ Spring Boot

                ✔ MySQL

                ✔ React

                Overall Resume Score : 85/100

                Recommendation

                Good Resume.
                Add more Projects and Certifications.
                """;
    }

}