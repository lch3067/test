import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export function Header({ isLoggedIn, user, onLogout }) {
    const navigate = useNavigate();

    const handleLogoutClick = () => {
        // 부모로부터 받은 onLogout 함수를 호출합니다.
        onLogout();
        // App.js의 onLogout에서 이미 navigate('/')를 처리하므로 여기서는 호출만 합니다.
    };

    return (
        <header style={{ padding: '1rem', background: '#fff', borderBottom: '1px solid #e5e7eb', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Link to="/" style={{ textDecoration: 'none', color: '#111827', fontWeight: 'bold', fontSize: '1.5rem' }}>
                MyBank
            </Link>
            <nav>
                {isLoggedIn && user ? (
                    // 로그인 상태일 때
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <span style={{ color: '#374151' }}>{user?.name || user?.id || user?.loginId}님, 환영합니다!</span>
                        <button onClick={handleLogoutClick} style={{ cursor: 'pointer', background: 'none', border: '1px solid #d1d5db', padding: '0.5rem 1rem', borderRadius: '0.5rem' }}>
                            로그아웃
                        </button>
                    </div>
                ) : (
                    // 로그아웃 상태일 때
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <Link to="/login" style={{ textDecoration: 'none', color: '#fff', backgroundColor: '#3b82f6', padding: '0.5rem 1rem', borderRadius: '0.5rem' }}>로그인</Link>
                        <Link to="/signup" style={{ textDecoration: 'none', color: '#fff', backgroundColor: '#3b82f6', padding: '0.5rem 1rem', borderRadius: '0.5rem' }}>회원가입</Link>
                    </div>
                )}
            </nav>
        </header >
    );
}