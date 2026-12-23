package com.AI.Mock.Interiview.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.AI.Mock.Interiview.entity.Company;
import com.AI.Mock.Interiview.repository.CompanyRepository;

@Service
public class CompanyService {

    @Autowired
    private CompanyRepository companyRepository;


    // ================= GET ALL =================

    public List<Company> getAllCompanies() {

        return companyRepository.findAll();
    }


    // ================= GET BY ID =================

    public Company getCompanyById(Long id) {

        return companyRepository.findById(id).orElse(null);
    }


    // ================= ADD =================

    public Company addCompany(Company company) {

        return companyRepository.save(company);
    }


    // ================= UPDATE =================

    public Company updateCompany(Long id, Company updatedCompany) {

        Company existingCompany =
                companyRepository.findById(id).orElse(null);

        if (existingCompany == null) {
            return null;
        }

        existingCompany.setCompanyName(
                updatedCompany.getCompanyName()
        );

        existingCompany.setCompanyType(
                updatedCompany.getCompanyType()
        );

        return companyRepository.save(existingCompany);
    }


    // ================= DELETE =================

    public boolean deleteCompany(Long id) {

        if (!companyRepository.existsById(id)) {
            return false;
        }

        companyRepository.deleteById(id);

        return true;
    }
}