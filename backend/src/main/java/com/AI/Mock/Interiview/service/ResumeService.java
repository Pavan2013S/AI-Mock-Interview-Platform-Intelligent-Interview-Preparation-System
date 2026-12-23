package com.AI.Mock.Interiview.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.AI.Mock.Interiview.entity.Resume;
import com.AI.Mock.Interiview.repository.ResumeRepository;

@Service
public class ResumeService {

    @Autowired
    private ResumeRepository resumeRepository;

    public Resume uploadResume(Resume resume) {

        return resumeRepository.save(resume);
    }

    public List<Resume> getUserResumes(Long userId) {

        return resumeRepository.findByUserId(userId);
    }

}