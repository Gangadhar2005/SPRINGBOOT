package com.spring.Expenses.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.spring.Expenses.model.Expenses;
import com.spring.Expenses.service.ExpensesService;

//http://localhost:9704/expenses/create
@RestController
@RequestMapping("/expenses")

public class ExpensesController {
	@Autowired
	ExpensesService expensesService;

	@PostMapping("/create")
	Expenses createExpenses(@RequestBody Expenses expenses) {
		return expensesService.createExpenses(expenses);

	}

	@GetMapping("/getExpenses")
	List<Expenses> getAllExpenses() {
		return expensesService.getAllExpenses();

	}

	@GetMapping("/ getExpenses/{expenseid}")
	Expenses getExpenses(@PathVariable Long expenseid) {
		return expensesService.getExpenses(expenseid);

	}

	@GetMapping("/getExpense/cat/{category}")
	List<Expenses> getExpenses(@PathVariable String category) {
		return expensesService.getExpenses(category);

	}
	@PutMapping("/update/{expenseid}")
	Expenses updateexpenes(@PathVariable Long expenseid,@RequestBody Expenses expenses) {
		return expensesService.updateExpenses(expenses, expenseid);
	}
	
	@GetMapping("/del/{expenseid}")
	String deleteExpenses(@PathVariable Long expenseid) {
		expensesService.deleteExpenses(expenseid);
		return "Expense with ID " + expenseid + "Deleted Successfully ";
				
	}
	

}
