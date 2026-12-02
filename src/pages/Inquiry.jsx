import React, { useState, useEffect } from 'react';
import { 
  FiMessageSquare, 
  FiClock, 
  FiCheckCircle, 
  FiChevronDown, 
  FiChevronUp, 
  FiSend, 
  FiUser, 
  FiMail, 
  FiInfo, 
  FiHelpCircle 
} from 'react-icons/fi';
import './Inquiry.css';

const CATEGORIES = [
  '예약 문의',
  '투어 프로그램 문의',
  '취소/환불 문의',
  '기타 문의'
];

const Inquiry = () => {
  const [inquiries, setInquiries] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    category: CATEGORIES[0],
    title: '',
    message: ''
  });
  const [expandedId, setExpandedId] = useState(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Load inquiries from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('sosohoho_inquiries');
    if (saved) {
      setInquiries(JSON.parse(saved));
    }
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newInquiry = {
      id: Date.now().toString(),
      ...formData,
      status: '답변 대기중',
      inquiryDate: new Date().toLocaleDateString(),
      replyContent: null,
      replyDate: null
    };

    const updated = [newInquiry, ...inquiries];
    setInquiries(updated);
    localStorage.setItem('sosohoho_inquiries', JSON.stringify(updated));

    setSubmitSuccess(true);
    
    // Reset form fields except contact/name for convenience if they submit again
    setFormData({
      name: formData.name,
      contact: formData.contact,
      category: CATEGORIES[0],
      title: '',
      message: ''
    });

    // Auto expand the newly created inquiry to show it was added
    setExpandedId(newInquiry.id);

    setTimeout(() => {
      setSubmitSuccess(false);
    }, 5000);
  };

  const toggleExpand = (id) => {
    if (expandedId === id) {
      setExpandedId(null);
    } else {
      setExpandedId(id);
    }
  };

  return (
    <section className="section" style={{ backgroundColor: 'var(--color-ivory)' }}>
      <div className="container">
        <h2 className="section-title">고객 문의</h2>
        <p className="section-subtitle">전통 문화 체험 및 골목길 탐방에 대해 궁금한 점을 남겨주시면 정성껏 답변해 드립니다.</p>

        <div className="inquiry-layout">
          {/* 문의 작성 폼 */}
          <div className="inquiry-form-card card">
            <div className="form-title-area">
              <FiMessageSquare className="inquiry-title-icon" />
              <h3>문의 사항 작성</h3>
              <p>기재해주신 연락처(이메일/번호)를 통해 답변 소식을 안내해 드립니다.</p>
            </div>

            <form onSubmit={handleSubmit} className="inquiry-form">
              <div className="inquiry-form-grid">
                <div className="form-group-inquiry">
                  <label htmlFor="name"><FiUser className="form-label-icon" /> 성함</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    required 
                    placeholder="홍길동"
                    value={formData.name} 
                    onChange={handleInputChange} 
                  />
                </div>

                <div className="form-group-inquiry">
                  <label htmlFor="contact"><FiMail className="form-label-icon" /> 연락처 또는 이메일</label>
                  <input 
                    type="text" 
                    id="contact" 
                    name="contact" 
                    required 
                    placeholder="010-1234-5678 또는 email@example.com"
                    value={formData.contact} 
                    onChange={handleInputChange} 
                  />
                </div>

                <div className="form-group-inquiry full-width">
                  <label htmlFor="category"><FiInfo className="form-label-icon" /> 문의 유형</label>
                  <select 
                    id="category" 
                    name="category" 
                    value={formData.category} 
                    onChange={handleInputChange}
                  >
                    {CATEGORIES.map((cat, index) => (
                      <option key={index} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group-inquiry full-width">
                  <label htmlFor="title">문의 제목</label>
                  <input 
                    type="text" 
                    id="title" 
                    name="title" 
                    required 
                    placeholder="제목을 입력해 주세요."
                    value={formData.title} 
                    onChange={handleInputChange} 
                  />
                </div>

                <div className="form-group-inquiry full-width">
                  <label htmlFor="message">문의 내용</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    required 
                    placeholder="투어 코스, 인원 조율, 취소 규정 등 문의하고 싶으신 내용을 상세히 적어주세요."
                    value={formData.message} 
                    onChange={handleInputChange}
                  ></textarea>
                </div>
              </div>

              {submitSuccess && (
                <div className="inquiry-toast-success">
                  <FiCheckCircle className="toast-icon" />
                  <span>문의가 정상적으로 등록되었습니다! 하단에서 확인 가능합니다.</span>
                </div>
              )}

              <button type="submit" className="btn btn-block btn-submit-inquiry">
                <FiSend className="btn-send-icon" /> 문의 등록하기
              </button>
            </form>
          </div>

          {/* 문의 내역 조회 목록 */}
          <div className="inquiry-list-section">
            <h3 className="list-title">내 문의 내역 ({inquiries.length})</h3>
            <p className="list-subtitle">남겨주신 문의와 관리자 답변을 실시간으로 확인하실 수 있습니다.</p>

            {inquiries.length === 0 ? (
              <div className="empty-inquiry-box card">
                <FiHelpCircle className="empty-icon-inquiry" />
                <p>등록된 문의 내역이 없습니다. 궁금한 사항을 남겨보세요!</p>
              </div>
            ) : (
              <div className="inquiries-container">
                {inquiries.map((inquiry) => {
                  const isExpanded = expandedId === inquiry.id;
                  const isAnswered = inquiry.status === '답변 완료';

                  return (
                    <div 
                      key={inquiry.id} 
                      className={`inquiry-card card ${isExpanded ? 'expanded' : ''} ${isAnswered ? 'answered' : ''}`}
                    >
                      {/* 문의 카드 헤더 (누르면 펼쳐짐) */}
                      <div className="inquiry-card-header" onClick={() => toggleExpand(inquiry.id)}>
                        <div className="header-meta-left">
                          <span className="inquiry-category-tag">{inquiry.category}</span>
                          <span className="inquiry-date-text">{inquiry.inquiryDate}</span>
                        </div>
                        
                        <div className="header-title-row">
                          <h4>{inquiry.title}</h4>
                          <span className={`inquiry-status-badge ${isAnswered ? 'done' : 'waiting'}`}>
                            {isAnswered ? <FiCheckCircle /> : <FiClock />}
                            {inquiry.status || '답변 대기중'}
                          </span>
                        </div>

                        <div className="header-meta-right">
                          <span className="applicant-name-tag">작성자: {inquiry.name}</span>
                          <span className="expand-chevron">
                            {isExpanded ? <FiChevronUp /> : <FiChevronDown />}
                          </span>
                        </div>
                      </div>

                      {/* 문의 카드 상세 내용 (펼침 시 보임) */}
                      {isExpanded && (
                        <div className="inquiry-card-detail animate-fade-in">
                          <div className="detail-question">
                            <span className="detail-label">Q. 문의 내용</span>
                            <p className="detail-content-text">{inquiry.message}</p>
                          </div>

                          {isAnswered && inquiry.replyContent ? (
                            <div className="detail-answer-box">
                              <div className="answer-header">
                                <span className="answer-badge">A. 관리자 답변</span>
                                <span className="answer-date">{inquiry.replyDate}</span>
                              </div>
                              <p className="answer-content-text">{inquiry.replyContent}</p>
                            </div>
                          ) : (
                            <div className="detail-answer-pending">
                              <FiClock className="pending-clock-icon" />
                              <p>관리자가 문의 내용을 확인 중입니다. 답변이 등록되면 이곳에서 확인하실 수 있습니다.</p>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Inquiry;
