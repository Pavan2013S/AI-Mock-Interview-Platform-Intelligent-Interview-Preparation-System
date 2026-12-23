package com.AI.Mock.Interiview.ai;

import org.springframework.stereotype.Service;

@Service
public class PromptService {

    public String createInterviewPrompt(String company,
                                        String skill,
                                        String level) {

        return """
                You are an AI Interviewer.

                Company : %s
                Skill : %s
                Difficulty : %s

                Generate 10 interview questions.

                """.formatted(company, skill, level);

    }

}