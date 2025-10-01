package com.Bank.HMprojectBackEnd.dto;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.Id;
import javax.persistence.Table;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;


// 조회용 DTO

/**
 * CUSTOMER_TBL 테이블에 매핑되는 DTO 클래스
 */
@Data // @Getter, @Setter, @ToString, @EqualsAndHashCode, @RequiredArgsConstructor를 자동으로 만들어줍니다.
@NoArgsConstructor // 파라미터가 없는 기본 생성자를 만들어줍니다.
@AllArgsConstructor // 모든 필드를 파라미터로 받는 생성자를 만들어줍니다.
@Entity // 1:1 DB테이블과 테이블 맵핑
@Table(name="CUSTOMER_TBL") //
@Builder
public class UserDTO {

    @Id // 이 필드가 Primary Key임을 선언
    @Column(name = "login_id") // 'loginId' 필드는 DB의 'login_id' 컬럼과 연결됩니다.
    private String loginId;

    @Column(name = "user_pw") // 'userPw' 필드는 DB의 'user_pw' 컬럼과 연결됩니다.
    private String userPw;

    public UserDTO(UserDTO userEntity) {
        this.loginId = userEntity.getLoginId();
    }

}