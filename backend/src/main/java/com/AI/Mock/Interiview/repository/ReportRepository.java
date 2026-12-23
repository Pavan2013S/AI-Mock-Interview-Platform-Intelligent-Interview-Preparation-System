package com.AI.Mock.Interiview.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.AI.Mock.Interiview.entity.Report;

@Repository
public interface ReportRepository extends JpaRepository<Report, Long> {

    Optional<Report> findByInterviewId(Long interviewId);

}