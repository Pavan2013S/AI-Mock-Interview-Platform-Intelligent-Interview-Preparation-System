package com.AI.Mock.Interiview.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class InterviewDTO {

    private Long userId;

    private String companyName;

    private String jobRole;

    private String interviewType;
}