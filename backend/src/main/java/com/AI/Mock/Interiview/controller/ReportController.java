package com.AI.Mock.Interiview.controller;

import java.util.Optional;

import org.springframework.web.bind.annotation.*;

import com.AI.Mock.Interiview.entity.Report;
import com.AI.Mock.Interiview.service.ReportService;

@RestController
@RequestMapping("/api/report")
@CrossOrigin(origins = "http://localhost:5173")
public class ReportController {

    private final ReportService reportService;

    public ReportController(ReportService reportService) {
        this.reportService = reportService;
    }

    @PostMapping("/save")
    public Report saveReport(@RequestBody Report report) {
        return reportService.saveReport(report);
    }

    @GetMapping("/{id}")
    public Optional<Report> getReport(@PathVariable Long id) {
        return reportService.getReport(id);
    }
}