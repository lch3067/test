import { useState } from 'react';
import axios from 'axios';

// 1. 부모로부터 받던 props 제거
export default function JoinPage() {
    // 2. formData 상태를 이 컴포넌트에서 직접 생성하고 관리합니다.
    const [formData, setFormData] = useState({
        id: '',
        password: '',
        terms: {
            service: false,
            privacy: false,
            marketing: false,
        },
    });

    const [showPrivacyModal, setShowPrivacyModal] = useState(false);
    const [showServiceModal, setShowServiceModal] = useState(false);
    const [showMarketingModal, setShowMarketingModal] = useState(false);

    // 3. 부모의 updateFormData 대신 내부의 setFormData를 사용하도록 수정
    const handleInputChange = (field, value) => {
        setFormData(prevData => ({
            ...prevData,
            [field]: value
        }));
    };

    const handleTermsChange = (field, checked) => {
        setFormData(prevData => ({
            ...prevData,
            terms: {
                ...prevData.terms,
                [field]: checked
            }
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault(); // 폼의 기본 제출 동작(새로고침)을 방지합니다.


        try {
            // 서버 API 명세에 맞춰 전송할 데이터를 준비합니다.
            const userData = {
                id: formData.id,
                password: formData.password,
            };

            // axios를 사용하여 POST 요청을 보냅니다.
            const response = await axios.post('http://localhost:8082/register', userData);

            console.log('회원가입 성공:', response.data);
            alert('회원가입이 성공적으로 완료되었습니다.');
            // 성공 시 로그인 페이지로 이동하는 등의 후속 처리를 할 수 있습니다.
            window.location.href = '/login';

        } catch (error) {
            console.error('회원가입 중 오류 발생:', error);
            if (error.response) {
                // 서버에서 에러 응답(4xx, 5xx)을 보낸 경우
                alert(`회원가입 실패: ${error.response.data.message || '서버에서 오류가 발생했습니다.'}`);
            } else {
                // 네트워크 오류 등으로 서버에 요청이 도달하지 못한 경우
                alert('회원가입 중 문제가 발생했습니다. 네트워크 연결을 확인해주세요.');
            }
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 sm:mb-6 text-center">개인정보 입력</h3>

            <div className="space-y-4 sm:space-y-6">
                {/* 계정 정보 */}
                <div className="pt-4 border-t border-gray-200">
                    <h4 className="text-base font-medium text-gray-800 mb-4 text-center">계정 정보</h4>

                    <div className="grid grid-cols-1 gap-4">
                        <div>
                            <label htmlFor="id" className="block text-sm font-medium text-gray-700 mb-2">
                                사용자 ID <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                id="id"
                                value={formData.id}
                                onChange={(e) => handleInputChange('id', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                                placeholder="영문, 숫자 조합 6~20자"
                                required
                            />
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                                비밀번호 <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="password"
                                id="password"
                                value={formData.password}
                                onChange={(e) => handleInputChange('password', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                                placeholder="영문, 숫자, 특수문자 조합 8자 이상"
                                required
                            />
                        </div>
                    </div>
                </div>

                {/* 약관 동의 */}
                <div className="pt-4 border-t border-gray-200">
                    <h4 className="text-base font-medium text-gray-800 mb-4 text-center">약관 동의</h4>

                    <div className="space-y-3">
                        <label className="flex items-start cursor-pointer">
                            <input
                                type="checkbox"
                                checked={formData.terms.service}
                                onChange={(e) => handleTermsChange('service', e.target.checked)}
                                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 mt-1 flex-shrink-0"
                                required
                            />
                            <div className="ml-3">
                                <span className="text-sm text-gray-700">
                                    서비스 이용약관에 동의합니다 <span className="text-red-500">(필수)</span>
                                </span>
                                <div className="flex items-center mt-1">
                                    <span className="text-xs text-gray-500">금융서비스 이용을 위한 필수 약관입니다.</span>
                                    <button
                                        type="button"
                                        className="ml-2 text-blue-600 text-sm hover:underline cursor-pointer"
                                        onClick={() => setShowServiceModal(true)}
                                    >
                                        전문보기
                                    </button>
                                </div>
                            </div>
                        </label>

                        <label className="flex items-start cursor-pointer">
                            <input
                                type="checkbox"
                                checked={formData.terms.privacy}
                                onChange={(e) => handleTermsChange('privacy', e.target.checked)}
                                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 mt-1 flex-shrink-0"
                                required
                            />
                            <div className="ml-3">
                                <span className="text-sm text-gray-700">
                                    개인정보 처리방침에 동의합니다 <span className="text-red-500">(필수)</span>
                                </span>
                                <div className="flex items-center mt-1">
                                    <span className="text-xs text-gray-500">개인정보 수집 및 이용에 대한 동의입니다.</span>
                                    <button
                                        type="button"
                                        className="ml-2 text-blue-600 text-sm hover:underline cursor-pointer"
                                        onClick={() => setShowPrivacyModal(true)}
                                    >
                                        전문보기
                                    </button>
                                </div>
                            </div>
                        </label>

                        <label className="flex items-start cursor-pointer">
                            <input
                                type="checkbox"
                                checked={formData.terms.marketing}
                                onChange={(e) => handleTermsChange('marketing', e.target.checked)}
                                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 mt-1 flex-shrink-0"
                            />
                            <div className="ml-3">
                                <span className="text-sm text-gray-700">
                                    마케팅 정보 수신에 동의합니다 <span className="text-gray-400">(선택)</span>
                                </span>
                                <div className="flex items-center mt-1">
                                    <span className="text-xs text-gray-500">상품 안내 및 혜택 정보를 받아보실 수 있습니다.</span>
                                    <button
                                        type="button"
                                        className="ml-2 text-blue-600 text-sm hover:underline cursor-pointer"
                                        onClick={() => setShowMarketingModal(true)}
                                    >
                                        전문보기
                                    </button>
                                </div>
                            </div>
                        </label>
                    </div>
                </div>
            </div>

            <div className="mt-8">
                <button
                    type="submit"
                    className="w-full py-3 px-4 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75 transition-colors"
                >
                    가입하기
                </button>
            </div>

            {/* 서비스 이용약관 모달 */}
            {showServiceModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] flex flex-col">
                        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200">
                            <h3 className="text-lg sm:text-xl font-semibold text-gray-800">서비스 이용약관</h3>
                            <button
                                onClick={() => setShowServiceModal(false)}
                                className="text-gray-400 hover:text-gray-600 cursor-pointer"
                            >
                                <div className="w-6 h-6 flex items-center justify-center">
                                    <i className="ri-close-line text-xl"></i>
                                </div>
                            </button>
                        </div>

                        <div className="p-4 sm:p-6 overflow-y-auto">
                            <div className="prose prose-sm max-w-none">
                                <h4 className="text-base font-semibold text-gray-800 mb-3">제1조 (목적)</h4>
                                <p className="text-sm text-gray-700 mb-4 leading-relaxed">
                                    이 약관은 TestBank(이하 "회사")가 제공하는 금융서비스(이하 "서비스")의 이용과 관련하여 회사와 이용자 간의 권리, 의무 및 책임사항, 기타 필요한 사항을 규정함을 목적으로 합니다.
                                </p>

                                <h4 className="text-base font-semibold text-gray-800 mb-3">제2조 (정의)</h4>
                                <p className="text-sm text-gray-700 mb-2 leading-relaxed">이 약관에서 사용하는 용어의 정의는 다음과 같습니다.</p>
                                <ul className="text-sm text-gray-700 mb-6 space-y-2 pl-4">
                                    <li>• "서비스"라 함은 회사가 제공하는 모든 금융서비스를 의미합니다.</li>
                                    <li>• "이용자"라 함은 이 약관에 따라 회사가 제공하는 서비스를 받는 회원 및 비회원을 의미합니다.</li>
                                    <li>• "회원"이라 함은 회사에 개인정보를 제공하여 회원등록을 한 자로서, 회사의 정보를 지속적으로 제공받으며, 회사가 제공하는 서비스를 계속적으로 이용할 수 있는 자를 의미합니다.</li>
                                </ul>

                                <h4 className="text-base font-semibold text-gray-800 mb-3">제3조 (약관의 효력 및 변경)</h4>
                                <p className="text-sm text-gray-700 mb-4 leading-relaxed">
                                    이 약관은 서비스를 이용하고자 하는 모든 이용자에 대하여 그 효력을 발생합니다. 회사는 필요하다고 인정되는 경우 이 약관을 변경할 수 있으며, 변경된 약관은 서비스 내 공지사항을 통해 공지합니다.
                                </p>
                                {/* ... 약관 내용 생략 ... */}
                                <p className="text-xs text-gray-500 mt-8 pt-4 border-t border-gray-200">
                                    본 서비스 이용약관은 2024년 1월 1일부터 적용됩니다.
                                </p>
                            </div>
                        </div>

                        <div className="flex justify-end p-4 sm:p-6 border-t border-gray-200">
                            <button
                                onClick={() => setShowServiceModal(false)}
                                className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 whitespace-nowrap cursor-pointer"
                            >
                                확인
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* 개인정보 처리방침 모달 */}
            {showPrivacyModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] flex flex-col">
                        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200">
                            <h3 className="text-lg sm:text-xl font-semibold text-gray-800">개인정보 처리방침</h3>
                            <button
                                onClick={() => setShowPrivacyModal(false)}
                                className="text-gray-400 hover:text-gray-600 cursor-pointer"
                            >
                                <div className="w-6 h-6 flex items-center justify-center">
                                    <i className="ri-close-line text-xl"></i>
                                </div>
                            </button>
                        </div>

                        <div className="p-4 sm:p-6 overflow-y-auto">
                            <div className="prose prose-sm max-w-none">
                                {/* ... 약관 내용 생략 ... */}
                                <p className="text-xs text-gray-500 mt-8 pt-4 border-t border-gray-200">
                                    본 개인정보처리방침은 2024년 1월 1일부터 적용됩니다.
                                </p>
                            </div>
                        </div>

                        <div className="flex justify-end p-4 sm:p-6 border-t border-gray-200">
                            <button
                                onClick={() => setShowPrivacyModal(false)}
                                className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 whitespace-nowrap cursor-pointer"
                            >
                                확인
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* 마케팅 정보 수신 동의 모달 */}
            {showMarketingModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] flex flex-col">
                        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200">
                            <h3 className="text-lg sm:text-xl font-semibold text-gray-800">마케팅 정보 수신 동의</h3>
                            <button
                                onClick={() => setShowMarketingModal(false)}
                                className="text-gray-400 hover:text-gray-600 cursor-pointer"
                            >
                                <div className="w-6 h-6 flex items-center justify-center">
                                    <i className="ri-close-line text-xl"></i>
                                </div>
                            </button>
                        </div>

                        <div className="p-4 sm:p-6 overflow-y-auto">
                            <div className="prose prose-sm max-w-none">
                                {/* ... 약관 내용 생략 ... */}
                                <p className="text-xs text-gray-500 mt-8 pt-4 border-t border-gray-200">
                                    본 마케팅 정보 수신 동의서는 2024년 1월 1일부터 적용됩니다.
                                </p>
                            </div>
                        </div>

                        <div className="flex justify-end p-4 sm:p-6 border-t border-gray-200">
                            <button
                                onClick={() => setShowMarketingModal(false)}
                                className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 whitespace-nowrap cursor-pointer"
                            >
                                확인
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </form>
    );
}