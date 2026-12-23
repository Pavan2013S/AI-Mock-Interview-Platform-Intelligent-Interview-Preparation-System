package com.AI.Mock.Interiview.dto;

public class AdminDashboardResponse {

    private long users;
    private long companies;
    private long interviews;
    private long questions;

    public AdminDashboardResponse() {
    }

    public AdminDashboardResponse(long users,
                                  long companies,
                                  long interviews,
                                  long questions) {
        this.users = users;
        this.companies = companies;
        this.interviews = interviews;
        this.questions = questions;
    }

    public long getUsers() {
        return users;
    }

    public void setUsers(long users) {
        this.users = users;
    }

    public long getCompanies() {
        return companies;
    }

    public void setCompanies(long companies) {
        this.companies = companies;
    }

    public long getInterviews() {
        return interviews;
    }

    public void setInterviews(long interviews) {
        this.interviews = interviews;
    }

    public long getQuestions() {
        return questions;
    }

    public void setQuestions(long questions) {
        this.questions = questions;
    }
}