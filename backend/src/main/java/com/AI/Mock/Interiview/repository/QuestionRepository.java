package com.AI.Mock.Interiview.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.AI.Mock.Interiview.entity.Question;

@Repository
public interface QuestionRepository extends JpaRepository<Question, Long> {

    // All questions for a company
    List<Question> findByCompany(String company);

    // Company + question type
    List<Question> findByCompanyAndQuestionType(
            String company,
            String questionType
    );

    // Company + difficulty
    List<Question> findByCompanyAndDifficulty(
            String company,
            String difficulty
    );

    // Category
    List<Question> findByCategory(String category);

    // General questions
    List<Question> findByQuestionType(String questionType);

    // Company + category
    List<Question> findByCompanyAndCategory(
            String company,
            String category
    );
}