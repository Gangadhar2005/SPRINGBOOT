package com.spring.Expenses.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.spring.Expenses.model.Expenses;
import com.spring.Expenses.repo.ExpensesRepo;

@Service

public class ExpensesServiceImpl implements ExpensesService {
	@Autowired
	ExpensesRepo expensesRepo;

	@Override
	public com.spring.Expenses.model.Expenses createExpenses(com.spring.Expenses.model.Expenses expenses) {

		return expensesRepo.save(expenses);
	}

	@Override
	public List<com.spring.Expenses.model.Expenses> getAllExpenses() {
		// TODO Auto-generated method stub
		return expensesRepo.findAll();
	}

	@Override
	public com.spring.Expenses.model.Expenses getExpenses(Long expenseid) {
		// TODO Auto-generated method stub
		return expensesRepo.findById(expenseid).get();
	}

	@Override
	public List<com.spring.Expenses.model.Expenses> getExpenses(String category) {
		// TODO Auto-generated method stub
		return expensesRepo.findByCategory(category);
	}

	@Override
	public com.spring.Expenses.model.Expenses updateExpenses(com.spring.Expenses.model.Expenses expenses,
			Long expenseid) {
		// TODO Auto-generated method stub
		Expenses dbExpenses = getExpenses(expenseid);

		dbExpenses.setAmount(expenses.getAmount());
		dbExpenses.setCategory(expenses.getCategory());
		dbExpenses.setDescription(expenses.getDescription());
		dbExpenses.setExpenseDate(expenses.getExpenseDate());
		dbExpenses.setLocation(expenses.getLocation());
		dbExpenses.setMerchantName(expenses.getMerchantName());
		dbExpenses.setPaymentMode(expenses.getPaymentMode());
		dbExpenses.setTitle(expenses.getTitle());

		return expensesRepo.save(dbExpenses);

	}

	@Override
	public void deleteExpenses(Long expenseid) {
		// TODO Auto-generated method stub
		expensesRepo.deleteById(expenseid);
		

	}
}