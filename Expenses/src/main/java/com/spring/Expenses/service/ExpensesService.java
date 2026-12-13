package com.spring.Expenses.service;

import java.util.List;

import com.spring.Expenses.model.Expenses;

public interface ExpensesService {
	//create Expenses
	public abstract Expenses createExpenses(Expenses expenses);
	//read all expenses
	public abstract List<Expenses> getAllExpenses();
	
	//Read expenses id
	public abstract Expenses getExpenses(Long expenseid);
	
	//expenses category
	public abstract List<Expenses> getExpenses(String category);
	
	
	//update expenses
	public abstract Expenses updateExpenses(Expenses expenses,Long expenseid);
	
	//delete expenses
	public abstract void deleteExpenses(Long  expenseid);

}
