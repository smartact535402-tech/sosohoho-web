import { useState, useRef } from 'react';
import { palacesData } from '../data/palacesData';
import CourseExplorer from '../components/CourseExplorer';
import './Palaces.css';

const Palaces = () => {
  const [selectedPalaceId, setSelectedPalaceId] = useState(1);
  const detailSectionRef = useRef(null);

  const selectedPalace = palacesData.find((p) => p.id === selectedPalaceId);

  const handlePalaceSelect = (id) => {
    setSelectedPalaceId(id);
    setTimeout(() => {
      detailSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  return (
    <section className="section palaces-page-bg">
      <div className="container">
        <h2 className="section-title">궁궐 & 수원화성</h2>
        <p className="section-subtitle">조선 왕조의 숨결이 깃든 고궁과 수려한 수원화성을 거닐어 보세요</p>

        {/* Overview Grid */}
        <div className="palace-grid">
          {palacesData.map((palace) => (
            <div
              key={palace.id}
              className={`card palace-card ${selectedPalaceId === palace.id ? 'active-palace-card' : ''}`}
              onClick={() => handlePalaceSelect(palace.id)}
            >
              <div className="palace-img-wrapper">
                <img src={palace.image} alt={palace.name} />
                <div className="palace-card-overlay">
                  <span>자세히 보기</span>
                </div>
              </div>
              <div className="palace-content">
                <h3 className="palace-name">
                  {palace.name} <span className="palace-eng-small">{palace.englishName}</span>
                </h3>
                <p className="palace-desc">{palace.desc}</p>
                <div className="palace-point-wrapper">
                  <span className="palace-point-badge">대표 명소</span>
                  <span className="palace-point-text">{palace.point.replace('추천 명소: ', '')}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Palace Detail Interactive Section */}
        <div className="palace-detail-section" ref={detailSectionRef}>
          {/* Quick tab navigator for detailed view */}
          <div className="palace-detail-tabs">
            {palacesData.map((p) => (
              <button
                key={p.id}
                className={`palace-tab-btn ${selectedPalaceId === p.id ? 'active' : ''}`}
                onClick={() => setSelectedPalaceId(p.id)}
              >
                {p.name}
              </button>
            ))}
          </div>

          <div className="palace-detail-container card fade-in">
            {/* Top: Palace General Info & Image */}
            <div className="palace-detail-header">
              <div className="palace-detail-img-box">
                <img src={selectedPalace.image} alt={selectedPalace.name} />
                <div className="palace-detail-title-overlay">
                  <h2>{selectedPalace.name}</h2>
                  <p>{selectedPalace.englishName}</p>
                </div>
              </div>

              <div className="palace-detail-intro-box">
                <h3 className="intro-title">역사와 문화적 가치</h3>
                <p className="intro-text">{selectedPalace.detailDesc}</p>

                <div className="info-grid">
                  <div className="info-item">
                    <div className="info-icon">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                    </div>
                    <div className="info-details">
                      <span className="info-label">정기 휴궁일</span>
                      <span className="info-val">{selectedPalace.closed}</span>
                    </div>
                  </div>

                  <div className="info-item">
                    <div className="info-icon">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                    </div>
                    <div className="info-details">
                      <span className="info-label">관람시간</span>
                      <span className="info-val">{selectedPalace.hours}</span>
                    </div>
                  </div>

                  <div className="info-item">
                    <div className="info-icon">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
                    </div>
                    <div className="info-details">
                      <span className="info-label">관람료</span>
                      <span className="info-val">{selectedPalace.admission}</span>
                    </div>
                  </div>

                  <div className="info-item">
                    <div className="info-icon">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                    </div>
                    <div className="info-details">
                      <span className="info-label">주요 행사 및 안내</span>
                      <span className="info-val">{selectedPalace.special}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Middle: Interactive Tour Route (추천 관람 코스) */}
            <div className="palace-tour-route-box">
              <CourseExplorer
                variant="palace"
                title={`${selectedPalace.name} 추천 관람 코스`}
                subtitle="번호를 클릭해 각 전각·명소의 상세 해설과 사진을 확인해 보세요 (사진·지도 클릭 시 크게 보기)"
                steps={selectedPalace.route}
                mapImage={selectedPalace.mapImage}
                mapAlt={`${selectedPalace.name} 관람 코스 지도`}
                fallbackImage={selectedPalace.image}
                totalDuration={selectedPalace.totalDuration}
                courseKey={`palace-${selectedPalace.id}`}
                defaultOpen={true}
              />
            </div>

            {/* Bottom: Tips Banner */}
            <div className="palace-tips-banner">
              <div className="tips-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line><circle cx="12" cy="12" r="10"></circle></svg>
              </div>
              <div className="tips-content">
                <strong>관람 꿀팁:</strong> {selectedPalace.tips}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Palaces;
