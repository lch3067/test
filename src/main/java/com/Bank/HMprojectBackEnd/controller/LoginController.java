package com.Bank.HMprojectBackEnd.controller;

import com.Bank.HMprojectBackEnd.dto.CredentialsDTO;
import com.Bank.HMprojectBackEnd.dto.UserDTO;
import com.Bank.HMprojectBackEnd.service.login.UserService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import lombok.RequiredArgsConstructor;

@RequiredArgsConstructor
@RestController
public class LoginController {

    private static final Logger logger = LoggerFactory.getLogger(LoginController.class);

    private final UserService userService;

    @PostMapping("/login")
    public ResponseEntity<UserDTO> login(@RequestBody CredentialsDTO credentialDTO) {
        System.out.println("<<< LoginController - login() >>>");

        UserDTO user = userService.login(credentialDTO);

        return ResponseEntity.ok(user); // 크롬브라우저 f12 개발자도구 > Headers : 200 OK => 새로운 JWT을 만들어 반환
    }

}
