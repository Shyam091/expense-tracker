package com.expense.tracker;

import org.springframework.stereotype.Service;
import java.util.*;

@Service
public class ExpenseService {

    private List<Expense> expenses = new ArrayList<>();
    private long id = 1;

    public List<Expense> getAllExpenses() {
        return expenses;
    }

    public Expense addExpense(Expense expense) {
        expense.setId(id++);
        expenses.add(expense);
        return expense;
    }

    public void deleteExpense(Long expenseId) {
        expenses.removeIf(e -> e.getId().equals(expenseId));
    }
}