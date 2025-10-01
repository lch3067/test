package com.Bank.HMprojectBackEnd.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

// 회원가입 목적의 DTO

@AllArgsConstructor
@NoArgsConstructor
@Builder
@Data
public class SignUpDTO {

	private String id;
	private char[] password;
}

