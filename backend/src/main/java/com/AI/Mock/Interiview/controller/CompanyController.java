package com.AI.Mock.Interiview.controller;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.AI.Mock.Interiview.entity.Company;
import com.AI.Mock.Interiview.service.CompanyService;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class CompanyController {

    @Autowired
    private CompanyService companyService;


    // =====================================================
    // ADMIN / GENERAL - GET ALL COMPANY OBJECTS
    // =====================================================

    @GetMapping("/api/companies")
    public List<Company> getAllCompanies() {

        return companyService.getAllCompanies();
    }


    // =====================================================
    // USER - GET COMPANY NAMES
    // =====================================================

    @GetMapping("/api/company/all")
    public List<String> getCompanyNames() {

        return companyService
                .getAllCompanies()
                .stream()
                .map(Company::getCompanyName)
                .collect(Collectors.toList());
    }


    // =====================================================
    // GET COMPANY BY ID
    // =====================================================

    @GetMapping("/api/companies/{id}")
    public ResponseEntity<Company> getCompanyById(
            @PathVariable Long id) {

        Company company =
                companyService.getCompanyById(id);

        if (company == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(company);
    }


    // =====================================================
    // ADD COMPANY
    // =====================================================

    @PostMapping("/api/companies")
    public ResponseEntity<Company> addCompany(
            @RequestBody Company company) {

        Company savedCompany =
                companyService.addCompany(company);

        return ResponseEntity.ok(savedCompany);
    }


    // =====================================================
    // UPDATE COMPANY
    // =====================================================

    @PutMapping("/api/companies/{id}")
    public ResponseEntity<Company> updateCompany(
            @PathVariable Long id,
            @RequestBody Company company) {

        Company updatedCompany =
                companyService.updateCompany(id, company);

        if (updatedCompany == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(updatedCompany);
    }


    // =====================================================
    // DELETE COMPANY
    // =====================================================

    @DeleteMapping("/api/companies/{id}")
    public ResponseEntity<String> deleteCompany(
            @PathVariable Long id) {

        boolean deleted =
                companyService.deleteCompany(id);

        if (!deleted) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(
                "Company deleted successfully"
        );
    }
}