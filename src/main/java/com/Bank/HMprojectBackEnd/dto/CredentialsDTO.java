package com.Bank.HMprojectBackEnd.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

// 비밀번호 인증 DTO(로그인시)

@AllArgsConstructor
@NoArgsConstructor
@Builder
@Data
public class CredentialsDTO {
	
	private String id;
	private char[] password;

}
