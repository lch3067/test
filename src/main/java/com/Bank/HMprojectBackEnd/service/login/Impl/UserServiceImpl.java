package com.Bank.HMprojectBackEnd.service.login.Impl;


import java.nio.CharBuffer;
import java.util.Arrays;

import com.Bank.HMprojectBackEnd.controller.JoinController;
import com.Bank.HMprojectBackEnd.dto.CredentialsDTO;
import com.Bank.HMprojectBackEnd.dto.SignUpDTO;
import com.Bank.HMprojectBackEnd.dto.UserDTO;
import com.Bank.HMprojectBackEnd.exception.AppException;
import com.Bank.HMprojectBackEnd.repository.UserRepository;
import com.Bank.HMprojectBackEnd.service.login.UserService;
import lombok.RequiredArgsConstructor;
import org.mindrot.jbcrypt.BCrypt;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private static final Logger logger = LoggerFactory.getLogger(UserServiceImpl.class);

    private final UserRepository userRepository;

    @Override
    public UserDTO login(CredentialsDTO credentialsDTO) {
        // 1. ID로 사용자를 찾습니다.
        UserDTO user = userRepository.findById(credentialsDTO.getId())
                .orElseThrow(() -> new AppException("Unknown user", HttpStatus.NOT_FOUND));

        // 2. jBCrypt를 사용하여 비밀번호를 비교합니다.
        // checkpw(사용자가 입력한 비밀번호, DB에 저장된 암호화된 비밀번호)
        if (BCrypt.checkpw(new String(credentialsDTO.getPassword()), user.getUserPw())) {
            // 3. 비밀번호가 일치하면 UserDTO로 변환하여 반환합니다.
            return new UserDTO(user);
        }

        // 4. 비밀번호가 일치하지 않으면 예외를 발생시킵니다.
        throw new AppException("Invalid password", HttpStatus.BAD_REQUEST);
    }

    @Override
    public UserDTO register(SignUpDTO userDTO) {
        logger.info("<<< UserService - register() >>>");

        logger.info("Id : " + userDTO.getId());
        logger.info("Password : " + Arrays.toString(userDTO.getPassword()));

        // BCrypt.gensalt()는 암호화에 사용할 salt를 생성합니다.
        String hashedPassword = BCrypt.hashpw(new String(userDTO.getPassword()), BCrypt.gensalt());

        // 2. User 객체를 생성할 때 암호화된 비밀번호를 저장합니다.
        UserDTO newUser = UserDTO.builder()
                .loginId(userDTO.getId())
                .userPw(hashedPassword) // 암호화된 비밀번호 저장
                .build();

        UserDTO save = userRepository.save(newUser);

        return new UserDTO(save);
    }
}
