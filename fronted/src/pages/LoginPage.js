import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function LoginPage({ onLoginSuccess }) {
    const [formData, setFormData] = useState({
        id: '',
        password: '',
        rememberMe: false,
    });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleInputChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const userData = {
                id: formData.id,
                password: formData.password,
            };
            const response = await axios.post('http://localhost:8082/login', userData);

            if (response.data && (response.data.id || response.data.loginId)) {
                // 부모의 콜백 함수를 호출하여 상태 업데이트를 위임
                onLoginSuccess(response.data);
            } else {
                setError("로그인 응답이 올바르지 않습니다.");
            }

        } catch (err) {
            console.error("로그인 실패:", err);
            setError(err.response?.data?.message || '아이디 또는 비밀번호가 올바르지 않습니다.');
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
            <div className="container mx-auto px-4 py-8">
                <div className="max-w-md mx-auto">
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-bold text-gray-800 mb-4" style={{ fontFamily: "Pacifico, serif" }}>logo</h1>
                        <h2 className="text-2xl font-semibold text-blue-600 mb-2">로그인</h2>
                        <p className="text-gray-600">안전한 금융 서비스에 로그인하세요</p>
                    </div>
                    <div className="bg-white rounded-lg shadow-lg p-6 sm:p-8 mb-6">
                        <form onSubmit={handleLogin} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">아이디</label>
                                <input
                                    type="text"
                                    value={formData.id}
                                    onChange={(e) => handleInputChange('id', e.target.value)}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                                    placeholder="아이디를 입력하세요"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">비밀번호</label>
                                <input
                                    type="password"
                                    value={formData.password}
                                    onChange={(e) => handleInputChange('password', e.target.value)}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                                    placeholder="비밀번호를 입력하세요"
                                    required
                                />
                            </div>
                            {error && <p className="text-red-500 text-sm text-center">{error}</p>}
                            <div className="flex items-center justify-between">
                                <label className="flex items-center cursor-pointer">
                                    <input type="checkbox" checked={formData.rememberMe} onChange={(e) => handleInputChange('rememberMe', e.target.checked)} className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500" />
                                    <span className="ml-2 text-sm text-gray-700">로그인 상태 유지</span>
                                </label>
                                <button type="button" className="text-sm text-blue-600 hover:underline cursor-pointer whitespace-nowrap">비밀번호 찾기</button>
                            </div>
                            <button type="submit" className="w-full py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap">로그인</button>
                        </form>
                    </div>
                    <div className="bg-white rounded-lg shadow-lg p-6">
                        <div className="text-center space-y-4">
                            <p className="text-sm text-gray-600">아직 계정이 없으신가요?</p>
                            <a href="/signup" className="inline-block w-full py-3 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors cursor-pointer text-center whitespace-nowrap">회원가입</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}