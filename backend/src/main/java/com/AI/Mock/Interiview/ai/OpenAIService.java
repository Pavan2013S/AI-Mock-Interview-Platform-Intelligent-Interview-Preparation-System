package com.AI.Mock.Interiview.ai;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class OpenAIService {

    @Autowired
    private PromptService promptService;

    @Autowired
    private ResumeAnalyzer resumeAnalyzer;

    @Autowired
    private InterviewEvaluator interviewEvaluator;

    // Generate Interview Questions
    public String generateInterviewQuestions(String company,
                                             String skill,
                                             String level) {

        String prompt = promptService.createInterviewPrompt(company, skill, level);

        // Later this prompt will be sent to OpenAI/Gemini API

        return prompt;
    }

    // Analyze Resume
    public String analyzeResume(String resumeText) {

        return resumeAnalyzer.analyzeResume(resumeText);
    }

    // Evaluate Interview
    public String evaluateInterview(String answers) {

        return interviewEvaluator.evaluateInterview(answers);
    }

}