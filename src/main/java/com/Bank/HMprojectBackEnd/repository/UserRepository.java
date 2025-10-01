package com.Bank.HMprojectBackEnd.repository;

import com.Bank.HMprojectBackEnd.dto.UserDTO;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<UserDTO, String> {

}
