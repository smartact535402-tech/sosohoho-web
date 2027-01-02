import React, { useState, useEffect } from 'react';
import { 
  FiLock, 
  FiSearch, 
  FiDownload, 
  FiTrash2, 
  FiCheck, 
  FiX, 
  FiRefreshCw, 
  FiDollarSign, 
  FiTrendingUp, 
  FiClock, 
  FiCheckCircle, 
  FiDatabase,
  FiCalendar,
  FiUser,
  FiPhone,
  FiMessageSquare,
  FiUsers,
  FiMail,
  FiHelpCircle,
  FiEdit3
} from 'react-icons/fi';
import './Admin.css';

const DEFAULT_PIN = '1234';

const MOCK_BOOKINGS = [
  {
    id: 'mock_1',
    name: '김민수',
    phone: '010-9876-5432',
    date: '2026-06-20',
    time: '18:30',
    guests: '2',
    message: '부모님을 모시고 갑니다. 경치가 잘 보이는 코스로 잘 부탁드립니다.',
    programName: '경복궁 야간 해설 투어',
    programFee: '20,000원',
    language: '한국어',
    status: '대기중',
    bookingDate: '2026-06-10'
  },
  {
    id: 'mock_2',
    name: '이서연',
    phone: '010-1234-5678',
    date: '2026-06-25',
    time: '14:00',
    guests: '1',
    message: '혼자 참가하는 여행입니다! 기대되네요.',
    programName: '창덕궁 전각 & 낙선재 해설 투어',
    programFee: '25,000원',
    language: '일본어',
    status: '승인됨',
    bookingDate: '2026-06-11'
  },
  {
    id: 'mock_3',
    name: '박준우',
    phone: '010-5555-1234',
    date: '2026-06-21',
    time: '18:30',
    guests: '4',
    message: '외국인 친구 2명과 함께 갑니다. 영어 해설 자료가 있을까요?',
    programName: '덕수궁 돌담길 & 야간 투어',
    programFee: '15,000원',
    language: '영어',
    status: '승인됨',
    bookingDate: '2026-06-11'
  },
  {
    id: 'mock_4',
    name: '최지우',
    phone: '010-8888-9999',
    date: '2026-06-18',
    time: '10:00',
    guests: '3',
    message: '',
    programName: '서촌 마을 골목길 산책',
    programFee: '10,000원',
    language: '중국어',
    status: '취소됨',
    bookingDate: '2026-06-09'
  },
  {
    id: 'mock_5',
    name: '정우성',
    phone: '010-2222-3333',
    date: '2026-06-22',
    time: '19:30',
    guests: '2',
    message: '야간 투어 시간 맞춰 갈게요.',
    programName: '창경궁 대온실 & 춘당지 투어',
    programFee: '15,000원',
    language: '한국어',
    status: '대기중',
    bookingDate: '2026-06-12'
  }
];

const MOCK_INQUIRIES = [
  {
    id: 'mock_inq_1',
    name: '이민호',
    contact: '010-9999-8888',
    category: '예약 문의',
    title: '경복궁 야간 해설 투어 단체 예약 가능한가요?',
    message: '회사 워크숍으로 15명 정도 단체로 해설 투어 참가하고 싶습니다. 혹시 추가 할인 혜택이나 해설사 한 분을 단독으로 배정하는 것이 가능한지 궁금합니다.',
    status: '답변 대기중',
    inquiryDate: '2026-06-11',
    replyContent: null,
    replyDate: null
  },
  {
    id: 'mock_inq_2',
    name: '한소희',
    contact: 'sohee@email.com',
    category: '취소/환불 문의',
    title: '창덕궁 투어 당일 취소 시 전액 환불 규정이 어떻게 되나요?',
    message: '피치 못할 사정으로 참가 당일에 취소해야 할 수도 있을 것 같습니다. 창덕궁 전각 & 낙선재 투어의 경우 당일 취소 시 환불 퍼센티지가 어떻게 되나요?',
    status: '답변 완료',
    inquiryDate: '2026-06-11',
    replyContent: '안녕하세요 한소희 님, sosohoho 입니다. 저희 체험 프로그램은 투어 시작 24시간 전까지 취소 시 100% 환불이 가능하며, 당일 취소의 경우에는 환불 및 취소가 불가한 점 양해 부탁드립니다. 추가 문의사항이 있으시면 언제든지 말씀해 주세요.',
    replyDate: '2026-06-12'
  },
  {
    id: 'mock_inq_3',
    name: '강하늘',
    contact: '010-3333-7777',
    category: '투어 프로그램 문의',
    title: '정동길 투어는 비가 와도 진행되나요?',
    message: '돌담길 걷기 투어가 우천 시에도 정상 진행되는지, 아니면 일정이 연기되거나 환불 처리가 되는지 설명해 주시면 감사하겠습니다.',
    status: '답변 대기중',
    inquiryDate: '2026-06-12',
    replyContent: null,
    replyDate: null
  }
];


const getAdminLangInfo = (lang) => {
  switch (lang) {
    case '영어':
      return { flag: '🇺🇸', label: '영어', code: 'en' };
    case '일본어':
      return { flag: '🇯🇵', label: '일본어', code: 'ja' };
    case '중국어':
      return { flag: '🇨🇳', label: '중국어', code: 'zh' };
    default:
      return { flag: '🇰🇷', label: '한국어', code: 'ko' };
  }
};

const Admin = () => {
  // Authorization States
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');

  // Active Tab
  const [activeTab, setActiveTab] = useState('bookings'); // 'bookings' or 'inquiries'

  // Data States
  const [bookings, setBookings] = useState([]);
  const [filteredBookings, setFilteredBookings] = useState([]);
  
  const [inquiries, setInquiries] = useState([]);
  const [filteredInquiries, setFilteredInquiries] = useState([]);
  
  // Search & Filter States
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [programFilter, setProgramFilter] = useState('all'); // for bookings tab
  const [languageFilter, setLanguageFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all'); // for inquiries tab

  // Replying state (inquiries)
  const [replyingId, setReplyingId] = useState(null);
  const [replyText, setReplyText] = useState('');

  // Toast State
  const [toast, setToast] = useState({ show: false, message: '', type: '' });

  // Load status and session authentication on mount
  useEffect(() => {
    const isAuth = sessionStorage.getItem('sosohoho_admin_authenticated');
    if (isAuth === 'true') {
      setIsAuthenticated(true);
    }

    const savedBookings = localStorage.getItem('sosohoho_bookings');
    if (savedBookings) {
      setBookings(JSON.parse(savedBookings));
    }

    const savedInquiries = localStorage.getItem('sosohoho_inquiries');
    if (savedInquiries) {
      setInquiries(JSON.parse(savedInquiries));
    }
  }, []);

  // Sync filtered bookings & inquiries when search/filters change
  useEffect(() => {
    if (activeTab === 'bookings') {
      let result = [...bookings];

      if (searchTerm) {
        const lowerSearch = searchTerm.toLowerCase();
        result = result.filter(
          b => 
            b.name.toLowerCase().includes(lowerSearch) || 
            b.phone.includes(searchTerm) || 
            b.programName.toLowerCase().includes(lowerSearch) ||
            (b.language && b.language.toLowerCase().includes(lowerSearch))
        );
      }

      if (statusFilter !== 'all') {
        result = result.filter(b => (b.status || '대기중') === statusFilter);
      }

      if (languageFilter !== 'all') {
        result = result.filter(b => (b.language || '한국어') === languageFilter);
      }

      if (programFilter !== 'all') {
        result = result.filter(b => b.programName === programFilter);
      }

      result.sort((a, b) => b.id.localeCompare(a.id));
      setFilteredBookings(result);
    } else {
      let result = [...inquiries];

      if (searchTerm) {
        const lowerSearch = searchTerm.toLowerCase();
        result = result.filter(
          i => 
            i.name.toLowerCase().includes(lowerSearch) || 
            i.contact.toLowerCase().includes(lowerSearch) || 
            i.title.toLowerCase().includes(lowerSearch) ||
            i.message.toLowerCase().includes(lowerSearch)
        );
      }

      if (statusFilter !== 'all') {
        result = result.filter(i => (i.status || '답변 대기중') === statusFilter);
      }

      if (categoryFilter !== 'all') {
        result = result.filter(i => i.category === categoryFilter);
      }

      result.sort((a, b) => b.id.localeCompare(a.id));
      setFilteredInquiries(result);
    }
  }, [bookings, inquiries, searchTerm, statusFilter, languageFilter, programFilter, categoryFilter, activeTab]);

  // Handle Tab Switch (reset search & status filter)
  const handleTabChange = (tabName) => {
    setActiveTab(tabName);
    setSearchTerm('');
    setStatusFilter('all');
    setLanguageFilter('all');
    setReplyingId(null);
    setReplyText('');
  };

  // Handle PIN submit
  const handlePinSubmit = (e) => {
    e.preventDefault();
    if (pinInput === DEFAULT_PIN) {
      sessionStorage.setItem('sosohoho_admin_authenticated', 'true');
      setIsAuthenticated(true);
      setPinError('');
      showToast('성공적으로 관리자 인증되었습니다.', 'success');
    } else {
      setPinError('비밀번호가 일치하지 않습니다. 다시 입력해 주세요. (기본: 1234)');
      setPinInput('');
    }
  };

  // Toast helper
  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast({ show: false, message: '', type: '' });
    }, 3500);
  };

  // Change booking status
  const handleStatusChange = (bookingId, newStatus) => {
    const updated = bookings.map(b => {
      if (b.id === bookingId) {
        showToast(`'${b.name}' 님의 예약 상태가 [${newStatus}]로 변경되었습니다.`, 'info');
        return { ...b, status: newStatus };
      }
      return b;
    });
    setBookings(updated);
    localStorage.setItem('sosohoho_bookings', JSON.stringify(updated));
  };

  // Delete booking
  const handleDeleteBooking = (bookingId, applicantName) => {
    if (window.confirm(`'${applicantName}' 님의 예약을 완전히 삭제하시겠습니까?`)) {
      const updated = bookings.filter(b => b.id !== bookingId);
      setBookings(updated);
      localStorage.setItem('sosohoho_bookings', JSON.stringify(updated));
      showToast(`'${applicantName}' 님의 예약이 삭제되었습니다.`, 'warning');
    }
  };

  // Reply to Inquiry
  const handleOpenReplyForm = (inquiry) => {
    setReplyingId(inquiry.id);
    setReplyText(inquiry.replyContent || '');
  };

  const handleSubmitReply = (inquiryId) => {
    if (!replyText.trim()) {
      alert('답변 내용을 입력해 주세요.');
      return;
    }

    const updated = inquiries.map(i => {
      if (i.id === inquiryId) {
        showToast(`'${i.name}' 님 문의에 답변이 등록되었습니다.`, 'success');
        return {
          ...i,
          status: '답변 완료',
          replyContent: replyText,
          replyDate: new Date().toLocaleDateString()
        };
      }
      return i;
    });

    setInquiries(updated);
    localStorage.setItem('sosohoho_inquiries', JSON.stringify(updated));
    setReplyingId(null);
    setReplyText('');
  };

  // Delete Inquiry
  const handleDeleteInquiry = (inquiryId, name) => {
    if (window.confirm(`'${name}' 님의 문의 사항을 삭제하시겠습니까?`)) {
      const updated = inquiries.filter(i => i.id !== inquiryId);
      setInquiries(updated);
      localStorage.setItem('sosohoho_inquiries', JSON.stringify(updated));
      showToast(`'${name}' 님의 문의가 삭제되었습니다.`, 'warning');
    }
  };

  // Seed mock data (both booking and inquiries)
  const handleSeedData = () => {
    if (window.confirm('기본 데모용 예약 및 문의 데이터를 등록하시겠습니까? (기존 데이터와 병합)')) {
      // Seed Bookings
      const existingBookingIds = new Set(bookings.map(b => b.id));
      const freshMockBookings = MOCK_BOOKINGS.filter(mb => !existingBookingIds.has(mb.id));
      const newBookings = [...bookings, ...freshMockBookings];
      setBookings(newBookings);
      localStorage.setItem('sosohoho_bookings', JSON.stringify(newBookings));

      // Seed Inquiries
      const existingInqIds = new Set(inquiries.map(i => i.id));
      const freshMockInquiries = MOCK_INQUIRIES.filter(mi => !existingInqIds.has(mi.id));
      const newInquiries = [...inquiries, ...freshMockInquiries];
      setInquiries(newInquiries);
      localStorage.setItem('sosohoho_inquiries', JSON.stringify(newInquiries));

      showToast(`데모 데이터가 추가되었습니다. (예약 ${freshMockBookings.length}건, 문의 ${freshMockInquiries.length}건)`, 'success');
    }
  };

  // Reset database
  const handleResetData = () => {
    if (window.confirm('경고: 모든 데이터를 초기화하시겠습니까? 예약 및 문의 내역이 전부 지워집니다.')) {
      setBookings([]);
      setInquiries([]);
      localStorage.removeItem('sosohoho_bookings');
      localStorage.removeItem('sosohoho_inquiries');
      showToast('모든 예약/문의 데이터가 초기화되었습니다.', 'warning');
    }
  };

  // CSV Export for current tab
  const handleExportCSV = () => {
    if (activeTab === 'bookings') {
      if (filteredBookings.length === 0) {
        showToast('내보낼 예약 데이터가 없습니다.', 'warning');
        return;
      }
      const headers = ['예약번호', '신청인', '연락처', '프로그램명', '해설언어', '참가희망일', '희망시간', '인원수', '참가요금', '상태', '요청사항', '신청일자'];
      const rows = filteredBookings.map(b => [
        b.id, b.name, b.phone, b.programName, b.language || '한국어', b.date, b.time, `${b.guests}명`, b.programFee, b.status || '대기중', b.message || '', b.bookingDate
      ]);
      triggerCSVDownload(headers, rows, 'bookings');
    } else {
      if (filteredInquiries.length === 0) {
        showToast('내보낼 문의 데이터가 없습니다.', 'warning');
        return;
      }
      const headers = ['문의번호', '문의자', '연락처/이메일', '문의유형', '제목', '내용', '진행상태', '답변내용', '문의일자', '답변일자'];
      const rows = filteredInquiries.map(i => [
        i.id, i.name, i.contact, i.category, i.title, i.message, i.status || '답변 대기중', i.replyContent || '', i.inquiryDate, i.replyDate || ''
      ]);
      triggerCSVDownload(headers, rows, 'inquiries');
    }
  };

  const triggerCSVDownload = (headers, rows, prefix) => {
    let csvContent = '\uFEFF';
    csvContent += headers.join(',') + '\n';
    rows.forEach(row => {
      csvContent += row.map(val => `"${val.toString().replace(/"/g, '""')}"`).join(',') + '\n';
    });
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `sosohoho_${prefix}_report_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast(`${prefix === 'bookings' ? '예약' : '문의'} 목록이 CSV로 저장되었습니다.`, 'success');
  };

  // Logout admin
  const handleLogout = () => {
    sessionStorage.removeItem('sosohoho_admin_authenticated');
    setIsAuthenticated(false);
    showToast('로그아웃되었습니다.', 'info');
  };

  // Helper: parse fees
  const parseFee = (feeStr, guestsStr) => {
    if (!feeStr || feeStr === '무료') return 0;
    const num = parseInt(feeStr.replace(/[^0-9]/g, ''), 10);
    const guests = parseInt(guestsStr, 10) || 1;
    return num * guests;
  };

  // Calculations for Stats Card
  const totalBookingsCount = bookings.length;
  const pendingBookingsCount = bookings.filter(b => (b.status || '대기중') === '대기중').length;
  const pendingInquiriesCount = inquiries.filter(i => (i.status || '답변 대기중') === '답변 대기중').length;
  const totalRevenue = bookings
    .filter(b => b.status === '승인됨')
    .reduce((acc, b) => acc + parseFee(b.programFee, b.guests), 0);

  // Filter distinct items
  const uniquePrograms = Array.from(new Set(bookings.map(b => b.programName)));
  const uniqueCategories = Array.from(new Set(inquiries.map(i => i.category)));

  // Render Lock Screen
  if (!isAuthenticated) {
    return (
      <div className="admin-login-wrapper">
        <div className="admin-login-card animate-pop-in">
          <div className="login-icon-circle">
            <FiLock />
          </div>
          <h2>관리자 모드 접속</h2>
          <p className="login-subtitle">소소호호 체험 신청 및 문의사항 관리자 화면입니다.<br/>비밀번호를 입력하여 접속해주세요.</p>
          <form onSubmit={handlePinSubmit} className="login-form">
            <div className="input-group">
              <input 
                type="password" 
                placeholder="관리자 핀코드 입력 (기본: 1234)" 
                value={pinInput} 
                onChange={(e) => setPinInput(e.target.value)}
                autoFocus
                required
              />
            </div>
            {pinError && <p className="error-text">{pinError}</p>}
            <button type="submit" className="btn btn-login">로그인</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <section className="admin-section">
      <div className="container">
        
        {/* Dashboard Header */}
        <div className="admin-header">
          <div>
            <h2 className="admin-title">관리자 대시보드</h2>
            <p className="admin-subtitle">신청된 전통 문화 체험 및 고객 문의 사항을 종합 관리합니다.</p>
          </div>
          <div className="admin-actions-top">
            <button className="btn btn-outline btn-sm-action" onClick={handleSeedData}>
              <FiDatabase className="btn-icon" /> 데모 데이터 생성
            </button>
            <button className="btn btn-outline btn-sm-action btn-danger" onClick={handleResetData}>
              <FiTrash2 className="btn-icon" /> 데이터 초기화
            </button>
            <button className="btn btn-navy btn-sm-action" onClick={handleLogout}>
              로그아웃
            </button>
          </div>
        </div>

        {/* Toast Notification */}
        {toast.show && (
          <div className={`admin-toast ${toast.type} animate-pop-in`}>
            <span>{toast.message}</span>
          </div>
        )}

        {/* System Stats Summary Card */}
        <div className="admin-stats-grid">
          <div className="stat-card total animate-fade-in">
            <div className="stat-icon-bg">
              <FiTrendingUp />
            </div>
            <div className="stat-info">
              <span className="stat-label">총 신청 건수</span>
              <span className="stat-val">{totalBookingsCount}건</span>
            </div>
          </div>

          <div className="stat-card pending animate-fade-in">
            <div className="stat-icon-bg">
              <FiClock />
            </div>
            <div className="stat-info">
              <span className="stat-label">예약 대기중</span>
              <span className="stat-val text-warning">{pendingBookingsCount}건</span>
            </div>
          </div>

          <div className="stat-card total-inquiry animate-fade-in">
            <div className="stat-icon-bg bg-purple">
              <FiMessageSquare />
            </div>
            <div className="stat-info">
              <span className="stat-label">답변 대기 문의</span>
              <span className="stat-val text-purple">{pendingInquiriesCount}건</span>
            </div>
          </div>

          <div className="stat-card revenue animate-fade-in">
            <div className="stat-icon-bg">
              <FiDollarSign />
            </div>
            <div className="stat-info">
              <span className="stat-label">확정 매출액 (승인 기준)</span>
              <span className="stat-val text-gold">{totalRevenue.toLocaleString()}원</span>
            </div>
          </div>
        </div>

        {/* Tab System Menu */}
        <div className="admin-tabs-wrapper">
          <button 
            className={`admin-tab-btn ${activeTab === 'bookings' ? 'active' : ''}`}
            onClick={() => handleTabChange('bookings')}
          >
            📋 체험 예약 신청 관리 ({bookings.length})
          </button>
          <button 
            className={`admin-tab-btn ${activeTab === 'inquiries' ? 'active' : ''}`}
            onClick={() => handleTabChange('inquiries')}
          >
            💬 고객 문의 사항 관리 ({inquiries.length})
          </button>
        </div>

        {/* Filter and Search Bar (Shared layout, dynamic options) */}
        <div className="admin-filter-bar card">
          <div className="search-box">
            <FiSearch className="search-icon" />
            <input 
              type="text" 
              placeholder={
                activeTab === 'bookings' 
                  ? "예약자 성함, 연락처, 프로그램 이름 검색..."
                  : "작성자 이름, 이메일, 문의 제목/내용 검색..."
              }
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="filter-group">
            <div className="filter-select-wrapper">
              <label>상태 필터</label>
              <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                <option value="all">전체 상태</option>
                {activeTab === 'bookings' ? (
                  <>
                    <option value="대기중">대기중</option>
                    <option value="승인됨">승인됨</option>
                    <option value="취소됨">취소됨</option>
                  </>
                ) : (
                  <>
                    <option value="답변 대기중">답변 대기중</option>
                    <option value="답변 완료">답변 완료</option>
                  </>
                )}
              </select>
            </div>

            {activeTab === 'bookings' ? (
              <>
                <div className="filter-select-wrapper">
                  <label>해설 언어 필터</label>
                  <select value={languageFilter} onChange={(e) => setLanguageFilter(e.target.value)}>
                    <option value="all">전체 해설 언어</option>
                    <option value="한국어">🇰🇷 한국어</option>
                    <option value="영어">🇺🇸 영어</option>
                    <option value="일본어">🇯🇵 일본어</option>
                    <option value="중국어">🇨🇳 중국어</option>
                  </select>
                </div>
                <div className="filter-select-wrapper">
                  <label>프로그램 필터</label>
                  <select value={programFilter} onChange={(e) => setProgramFilter(e.target.value)}>
                    <option value="all">전체 프로그램</option>
                    {uniquePrograms.map((prog, index) => (
                      <option key={index} value={prog}>{prog}</option>
                    ))}
                  </select>
                </div>
              </>
            ) : (
              <div className="filter-select-wrapper">
                <label>문의 유형 필터</label>
                <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
                  <option value="all">전체 문의 유형</option>
                  {uniqueCategories.map((cat, index) => (
                    <option key={index} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            )}

            <button className="btn btn-accent btn-export" onClick={handleExportCSV}>
              <FiDownload className="btn-icon" /> 보고서 내보내기 (CSV)
            </button>
          </div>
        </div>

        {/* 1. Bookings Tab View */}
        {activeTab === 'bookings' && (
          <>
            <div className="admin-table-container card">
              {filteredBookings.length === 0 ? (
                <div className="admin-empty-state">
                  <FiDatabase className="empty-icon" />
                  <h3>조회되는 예약 내역이 없습니다.</h3>
                  <p>필터링 조건을 바꾸거나 상단 '데모 데이터 생성' 버튼을 클릭해보세요.</p>
                </div>
              ) : (
                <div className="responsive-table-wrapper">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>신청일</th>
                        <th>신청자 정보</th>
                        <th>희망 프로그램 & 금액</th>
                        <th>해설 언어</th>
                        <th>예약 날짜 & 시간</th>
                        <th>인원</th>
                        <th>요청 사항</th>
                        <th>진행 상태</th>
                        <th className="text-center">상태 관리</th>
                        <th className="text-center">삭제</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredBookings.map((booking) => (
                        <tr key={booking.id} className="admin-row animate-fade-in">
                          <td className="col-date">{booking.bookingDate || '미정'}</td>
                          <td className="col-user">
                            <div className="user-info">
                              <span className="user-name"><FiUser className="cell-icon" /> {booking.name}</span>
                              <span className="user-phone"><FiPhone className="cell-icon" /> {booking.phone}</span>
                            </div>
                          </td>
                          <td className="col-program">
                            <div className="program-info">
                              <span className="program-name">{booking.programName}</span>
                              <span className="program-fee">{booking.programFee}</span>
                            </div>
                          </td>
                          <td className="col-lang">
                            {(() => {
                              const lInfo = getAdminLangInfo(booking.language);
                              return (
                                <span className={`admin-lang-badge lang-${lInfo.code}`}>
                                  {lInfo.flag} {lInfo.label}
                                </span>
                              );
                            })()}
                          </td>
                          <td className="col-schedule">
                            <div className="schedule-info">
                              <span><FiCalendar className="cell-icon" /> {booking.date}</span>
                              <span className="schedule-time">{booking.time}</span>
                            </div>
                          </td>
                          <td className="col-guests">
                            <span className="badge-guests"><FiUsers className="cell-icon" /> {booking.guests}명</span>
                          </td>
                          <td className="col-message">
                            {booking.message ? (
                              <span className="msg-preview" title={booking.message}><FiMessageSquare className="cell-icon" /> {booking.message}</span>
                            ) : (
                              <span className="text-muted">-</span>
                            )}
                          </td>
                          <td className="col-status">
                            <span className={`status-badge-admin ${
                              booking.status === '승인됨' ? 'approved' : 
                              booking.status === '취소됨' ? 'cancelled' : 'pending'
                            }`}>
                              {booking.status || '대기중'}
                            </span>
                          </td>
                          <td className="col-actions text-center">
                            <div className="action-buttons-group">
                              <button 
                                className="btn-action-status approve" 
                                disabled={booking.status === '승인됨'}
                                onClick={() => handleStatusChange(booking.id, '승인됨')}
                              >
                                <FiCheck /> 승인
                              </button>
                              <button 
                                className="btn-action-status cancel" 
                                disabled={booking.status === '취소됨'}
                                onClick={() => handleStatusChange(booking.id, '취소됨')}
                              >
                                <FiX /> 취소
                              </button>
                            </div>
                          </td>
                          <td className="col-delete text-center">
                            <button 
                              className="btn-delete" 
                              onClick={() => handleDeleteBooking(booking.id, booking.name)}
                            >
                              <FiTrash2 />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Mobile Card list for Bookings */}
            <div className="mobile-admin-list">
              {filteredBookings.map((booking) => (
                <div key={booking.id} className="mobile-booking-card card animate-fade-in">
                  <div className="card-top">
                    <span className="card-reg-date">신청일: {booking.bookingDate}</span>
                    <span className={`status-badge-admin ${
                      booking.status === '승인됨' ? 'approved' : 
                      booking.status === '취소됨' ? 'cancelled' : 'pending'
                    }`}>
                      {booking.status || '대기중'}
                    </span>
                  </div>
                  <div className="card-body-detail">
                    <h4>{booking.programName}</h4>
                    <div className="detail-item">
                      <span className="lbl">해설 언어:</span>
                      <span className="val">
                        {(() => {
                          const lInfo = getAdminLangInfo(booking.language);
                          return (
                            <span className={`admin-lang-badge lang-${lInfo.code}`}>
                              {lInfo.flag} {lInfo.label}
                            </span>
                          );
                        })()}
                      </span>
                    </div>
                    <div className="detail-item">
                      <span className="lbl">예약자:</span>
                      <span className="val">{booking.name} ({booking.phone})</span>
                    </div>
                    <div className="detail-item">
                      <span className="lbl">일정:</span>
                      <span className="val">{booking.date} / {booking.time}</span>
                    </div>
                    <div className="detail-item">
                      <span className="lbl">인원:</span>
                      <span className="val">{booking.guests}명</span>
                    </div>
                    {booking.message && (
                      <div className="detail-item msg">
                        <span className="lbl">요청사항:</span>
                        <span className="val">"{booking.message}"</span>
                      </div>
                    )}
                  </div>
                  <div className="card-footer-buttons">
                    <button 
                      className="btn-action-status approve"
                      disabled={booking.status === '승인됨'}
                      onClick={() => handleStatusChange(booking.id, '승인됨')}
                    >
                      <FiCheck /> 승인
                    </button>
                    <button 
                      className="btn-action-status cancel"
                      disabled={booking.status === '취소됨'}
                      onClick={() => handleStatusChange(booking.id, '취소됨')}
                    >
                      <FiX /> 취소
                    </button>
                    <button 
                      className="btn-delete-mobile"
                      onClick={() => handleDeleteBooking(booking.id, booking.name)}
                    >
                      <FiTrash2 /> 삭제
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* 2. Inquiries Tab View */}
        {activeTab === 'inquiries' && (
          <>
            <div className="admin-table-container card">
              {filteredInquiries.length === 0 ? (
                <div className="admin-empty-state">
                  <FiHelpCircle className="empty-icon" />
                  <h3>조회되는 고객 문의 내역이 없습니다.</h3>
                  <p>필터링 조건을 바꾸거나 상단 '데모 데이터 생성' 버튼을 클릭하여 테스트 데이터를 만드세요.</p>
                </div>
              ) : (
                <div className="responsive-table-wrapper">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>작성일</th>
                        <th>문의자 정보</th>
                        <th>문의 유형</th>
                        <th>제목 & 내용</th>
                        <th>답변 상태</th>
                        <th className="text-center">답변 관리</th>
                        <th className="text-center">삭제</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredInquiries.map((inquiry) => (
                        <React.Fragment key={inquiry.id}>
                          <tr className="admin-row animate-fade-in">
                            <td className="col-date">{inquiry.inquiryDate}</td>
                            <td className="col-user">
                              <div className="user-info">
                                <span className="user-name"><FiUser className="cell-icon" /> {inquiry.name}</span>
                                <span className="user-phone"><FiMail className="cell-icon" /> {inquiry.contact}</span>
                              </div>
                            </td>
                            <td>
                              <span className="inquiry-category-tag">{inquiry.category}</span>
                            </td>
                            <td className="col-message" style={{ maxWidth: '300px' }}>
                              <div className="program-info">
                                <span className="program-name">{inquiry.title}</span>
                                <span className="user-phone" style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', display: 'block' }}>
                                  {inquiry.message}
                                </span>
                              </div>
                            </td>
                            <td>
                              <span className={`status-badge-admin ${
                                inquiry.status === '답변 완료' ? 'approved' : 'pending'
                              }`}>
                                {inquiry.status || '답변 대기중'}
                              </span>
                            </td>
                            <td className="col-actions text-center">
                              <button 
                                className={`btn-action-status ${inquiry.replyContent ? 'approve' : 'cancel'}`}
                                onClick={() => handleOpenReplyForm(inquiry)}
                                style={{ borderStyle: 'solid' }}
                              >
                                <FiEdit3 /> {inquiry.replyContent ? '답변 수정' : '답변 작성'}
                              </button>
                            </td>
                            <td className="col-delete text-center">
                              <button 
                                className="btn-delete" 
                                onClick={() => handleDeleteInquiry(inquiry.id, inquiry.name)}
                              >
                                <FiTrash2 />
                              </button>
                            </td>
                          </tr>

                          {/* Inline Answer Edit Form */}
                          {replyingId === inquiry.id && (
                            <tr className="reply-row-tr animate-fade-in">
                              <td colSpan="7" className="reply-form-td">
                                <div className="reply-box card">
                                  <div className="reply-header">
                                    <h5>💬 '{inquiry.name}' 님께 답변 보내기</h5>
                                    <span>문의내용: "{inquiry.title}"</span>
                                  </div>
                                  <div className="reply-body-form">
                                    <textarea
                                      value={replyText}
                                      onChange={(e) => setReplyText(e.target.value)}
                                      placeholder="여기에 답변 글을 입력하세요. 등록 즉시 문의글 하단에 답변 내용이 동기화됩니다."
                                      autoFocus
                                    ></textarea>
                                    <div className="reply-actions">
                                      <button 
                                        className="btn btn-navy btn-sm" 
                                        onClick={() => handleSubmitReply(inquiry.id)}
                                      >
                                        답변 등록
                                      </button>
                                      <button 
                                        className="btn btn-outline btn-sm" 
                                        onClick={() => setReplyingId(null)}
                                      >
                                        취소
                                      </button>
                                    </div>
                                  </div>
                                </div>
                              </td>
                            </tr>
                          )}
                        </React.Fragment>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Mobile Card list for Inquiries */}
            <div className="mobile-admin-list">
              {filteredInquiries.map((inquiry) => (
                <div key={inquiry.id} className="mobile-booking-card card animate-fade-in">
                  <div className="card-top">
                    <span className="card-reg-date">작성일: {inquiry.inquiryDate}</span>
                    <span className={`status-badge-admin ${
                      inquiry.status === '답변 완료' ? 'approved' : 'pending'
                    }`}>
                      {inquiry.status || '답변 대기중'}
                    </span>
                  </div>
                  <div className="card-body-detail">
                    <span className="inquiry-category-tag" style={{ display: 'inline-block', marginBottom: '8px' }}>
                      {inquiry.category}
                    </span>
                    <h4>{inquiry.title}</h4>
                    <div className="detail-item">
                      <span className="lbl">작성자:</span>
                      <span className="val">{inquiry.name} ({inquiry.contact})</span>
                    </div>
                    <div className="detail-item msg">
                      <span className="lbl">문의내용:</span>
                      <span className="val">"{inquiry.message}"</span>
                    </div>
                    {inquiry.replyContent && (
                      <div className="detail-item msg" style={{ borderLeftColor: '#208B4E', backgroundColor: '#F0FAF3' }}>
                        <span className="lbl" style={{ color: '#208B4E' }}>등록된 답변:</span>
                        <span className="val" style={{ color: '#1B263B' }}>"{inquiry.replyContent}"</span>
                      </div>
                    )}
                  </div>
                  <div className="card-footer-buttons">
                    <button 
                      className="btn-action-status approve"
                      onClick={() => handleOpenReplyForm(inquiry)}
                      style={{ flex: 2 }}
                    >
                      <FiEdit3 /> {inquiry.replyContent ? '답변 수정' : '답변 등록'}
                    </button>
                    <button 
                      className="btn-delete-mobile"
                      onClick={() => handleDeleteInquiry(inquiry.id, inquiry.name)}
                    >
                      <FiTrash2 /> 삭제
                    </button>
                  </div>

                  {replyingId === inquiry.id && (
                    <div className="reply-box-mobile animate-fade-in" style={{ marginTop: '15px' }}>
                      <textarea
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        placeholder="모바일 답변 작성..."
                      ></textarea>
                      <div className="reply-actions" style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                        <button className="btn btn-navy" style={{ flex: 1, padding: '8px' }} onClick={() => handleSubmitReply(inquiry.id)}>등록</button>
                        <button className="btn btn-outline" style={{ flex: 1, padding: '8px' }} onClick={() => setReplyingId(null)}>취소</button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </>
        )}

      </div>
    </section>
  );
};

export default Admin;
