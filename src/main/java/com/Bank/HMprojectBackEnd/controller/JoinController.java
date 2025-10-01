package com.Bank.HMprojectBackEnd.controller;

import com.Bank.HMprojectBackEnd.dto.SignUpDTO;
import com.Bank.HMprojectBackEnd.dto.UserDTO;
import com.Bank.HMprojectBackEnd.service.login.UserService;
import org.springframework.web.bind.annotation.RestController;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

import lombok.RequiredArgsConstructor;

import java.net.URI;

@RequiredArgsConstructor
@RestController
public class JoinController {

    private static final Logger logger = LoggerFactory.getLogger(JoinController.class);

    private final UserService userService;

    @PostMapping("/register")
    public ResponseEntity<UserDTO> register(@RequestBody SignUpDTO signUpDTO) {
        logger.info("<<< AuthController - register() >>>");

        UserDTO user = userService.register(signUpDTO);

        logger.info("User : " + user);

        return ResponseEntity.created(URI.create("/users/" + user.getLoginId())).body(user);

    }

}
