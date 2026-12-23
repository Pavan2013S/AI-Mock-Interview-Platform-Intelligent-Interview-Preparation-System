package com.AI.Mock.Interiview.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "interview_answers")
public class InterviewAnswer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Which interview this answer belongs to
    @Column(nullable = false)
    private Long interviewId;

    // Question asked to the candidate
    @Column(nullable = false, length = 1000)
    private String questionText;

    // Reference answer from Question table
    @Column(length = 3000)
    private String referenceAnswer;

    // Answer given by user
    @Column(nullable = false, length = 5000)
    private String userAnswer;

    // Evaluation score
    private Double score;

    // AI/System generated feedback
    @Column(length = 5000)
    private String feedback;
}