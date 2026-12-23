package com.AI.Mock.Interiview.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "questions")
public class Question {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;


    // =====================================================
    // QUESTION
    // =====================================================

    @Column(nullable = false, length = 1000)
    private String questionText;


    // =====================================================
    // CORRECT / REFERENCE ANSWER
    // =====================================================

    @Column(nullable = false, length = 3000)
    private String answer;


    // =====================================================
    // CATEGORY
    // =====================================================

    // Java, Spring Boot, SQL, HR, DSA, etc.
    private String category;


    // =====================================================
    // DIFFICULTY
    // =====================================================

    // Easy, Medium, Hard
    private String difficulty;


    // =====================================================
    // COMPANY
    // =====================================================

    // Google, TCS, Infosys, Accenture, etc.
    // NULL for general questions
    private String company;


    // =====================================================
    // QUESTION TYPE
    // =====================================================

    // COMPANY, TECHNICAL, HR, GENERAL
    private String questionType;
}