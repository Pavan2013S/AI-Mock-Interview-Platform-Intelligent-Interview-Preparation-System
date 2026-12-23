package com.AI.Mock.Interiview.service;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.AI.Mock.Interiview.entity.Report;
import com.AI.Mock.Interiview.repository.ReportRepository;

@Service
public class ReportService {

    @Autowired
    private ReportRepository reportRepository;

    public Report saveReport(Report report) {

        return reportRepository.save(report);
    }

    public Optional<Report> getReport(Long interviewId) {

        return reportRepository.findByInterviewId(interviewId);
    }

}