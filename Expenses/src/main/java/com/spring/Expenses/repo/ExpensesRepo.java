package com.spring.Expenses.repo;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.spring.Expenses.model.Expenses;

@Repository
public interface ExpensesRepo extends JpaRepository<Expenses, Long> {

	public abstract List<Expenses> findByCategory(String category);
	

}
