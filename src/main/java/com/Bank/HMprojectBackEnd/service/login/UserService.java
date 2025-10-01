package com.Bank.HMprojectBackEnd.service.login;

import com.Bank.HMprojectBackEnd.dto.SignUpDTO;
import com.Bank.HMprojectBackEnd.dto.UserDTO;
import com.Bank.HMprojectBackEnd.dto.CredentialsDTO;

public interface UserService{

    public UserDTO login(CredentialsDTO credentialsDTO);

    public UserDTO register(SignUpDTO userDTO);

}
