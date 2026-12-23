package com.AI.Mock.Interiview.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "reports")
@Data
@NoArgsConstructor
public class Report {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Integer totalQuestions;

    private Integer correctAnswers;

    private Double score;

    @Lob
    private String feedback;

    @OneToOne
    @JoinColumn(name = "interview_id")
    private Interview interview;
}