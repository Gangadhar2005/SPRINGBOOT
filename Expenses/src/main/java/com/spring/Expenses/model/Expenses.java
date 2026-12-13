package com.spring.Expenses.model;

import java.math.BigDecimal;
import java.time.LocalDate;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "expense1")
@Getter
@Setter

public class Expenses {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	Long expenseid;
	String title;
	String description;
	BigDecimal amount;
	String category;
	String paymentMode;
	LocalDate expenseDate;
	String merchantName;
	String location;

}