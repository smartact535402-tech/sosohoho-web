import { useState } from 'react';
import { museumsData } from '../data/museumsData';
import CourseExplorer from '../components/CourseExplorer';
import './Museums.css';

const Museums = () => {
  const [activeTab, setActiveTab] = useState('all');

  const filteredMuseums = activeTab === 'all'
    ? museumsData
    : museumsData.filter((museum) => museum.category === activeTab);

  return (
    <section className="section" style={{ backgroundColor: 'var(--color-ivory-dark)' }}>
      <div className="container">
        <h2 className="section-title">박물관 안내</h2>
        <p className="section-subtitle">과거와 현재가 만나는 깊이 있는 배움의 공간 · 각 박물관의 추천 관람 코스 번호를 눌러보세요</p>

        {/* 지역 필터 탭 */}
        <div className="category-tabs">
          <button
            className={`tab-btn ${activeTab === 'all' ? 'active' : ''}`}
            onClick={() => setActiveTab('all')}
          >
            전체
          </button>
          <button
            className={`tab-btn ${activeTab === 'seoul' ? 'active' : ''}`}
            onClick={() => setActiveTab('seoul')}
          >
            서울/수도권
          </button>
          <button
            className={`tab-btn ${activeTab === 'yeongnam' ? 'active' : ''}`}
            onClick={() => setActiveTab('yeongnam')}
          >
            영남권 (경상)
          </button>
          <button
            className={`tab-btn ${activeTab === 'other' ? 'active' : ''}`}
            onClick={() => setActiveTab('other')}
          >
            호남/충청/기타
          </button>
        </div>

        <div className="museum-list">
          {filteredMuseums.map((museum) => (
            <div key={museum.id} className="museum-card">
              <div className="museum-card-main">
                <div className="museum-img-wrapper">
                  <img src={museum.image} alt={museum.name} />
                </div>
                <div className="museum-content">
                  <h3 className="museum-name">{museum.name}</h3>
                  <p className="museum-desc">{museum.desc}</p>
                  <div className="museum-info-grid">
                    <span className="info-label">관람시간</span>
                    <span>{museum.hours}</span>

                    <span className="info-label">위치</span>
                    <span>{museum.location}</span>

                    <span className="info-label">주요전시</span>
                    <span>{museum.exhibition}</span>
                  </div>
                </div>
              </div>

              {/* Interactive Numbered Recommended Course per Museum */}
              <CourseExplorer
                variant="compact"
                title={`${museum.name} 추천 관람 코스`}
                subtitle="번호를 클릭하면 대표 전시·유물 사진과 상세 해설이 펼쳐집니다"
                steps={museum.route}
                fallbackImage={museum.image}
                totalDuration={museum.totalDuration}
                courseKey={`museum-${museum.id}`}
                defaultOpen={false}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Museums;
