import { useState, useEffect, useRef } from 'react';
import './CourseExplorer.css';

const CourseExplorer = ({
  title = '추천 관람 코스',
  subtitle = '번호를 클릭해 각 장소의 상세 해설과 사진을 확인해 보세요',
  steps = [],
  mapImage = null,
  mapAlt = '관람 코스 지도',
  fallbackImage = '/palace_gyeongbokgung.jpg',
  variant = 'standard', // 'palace' | 'standard' | 'compact'
  defaultOpen = true,
  totalDuration = '',
  courseKey = '',
}) => {
  const [selection, setSelection] = useState({
    key: courseKey,
    index: defaultOpen ? 0 : -1,
  });
  const [lightbox, setLightbox] = useState(null); // { src, caption }
  const [imgErrorMap, setImgErrorMap] = useState({});
  const detailRef = useRef(null);

  const activeIndex =
    selection.key === courseKey ? selection.index : defaultOpen ? 0 : -1;

  const setActiveIndex = (next) => {
    setSelection((prev) => {
      const current = prev.key === courseKey ? prev.index : defaultOpen ? 0 : -1;
      const resolved = typeof next === 'function' ? next(current) : next;
      return { key: courseKey, index: resolved };
    });
  };

  // Close lightbox on Escape key
  useEffect(() => {
    if (!lightbox) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightbox]);

  if (!steps || steps.length === 0) return null;

  const isOpen = activeIndex >= 0 && activeIndex < steps.length;
  const activeStep = isOpen ? steps[activeIndex] : null;

  const handleStepClick = (idx) => {
    if (variant === 'compact' && activeIndex === idx) {
      setActiveIndex(-1);
      return;
    }
    setActiveIndex(idx);
  };

  const handlePrev = () => {
    if (activeIndex > 0) setActiveIndex((prev) => prev - 1);
  };

  const handleNext = () => {
    if (activeIndex < steps.length - 1) setActiveIndex((prev) => prev + 1);
  };

  const getStepImage = (step, idx) => {
    const key = `${courseKey}-${idx}`;
    if (imgErrorMap[key] || !step?.image) return fallbackImage;
    return step.image;
  };

  const handleImgError = (idx) => {
    const key = `${courseKey}-${idx}`;
    setImgErrorMap((prev) => ({ ...prev, [key]: true }));
  };

  const activeImageSrc = activeStep ? getStepImage(activeStep, activeIndex) : fallbackImage;

  return (
    <div className={`course-explorer course-explorer--${variant}`}>
      {/* Header */}
      <div className="ce-header">
        <div className="ce-header-main">
          <h3 className="ce-title">
            <span className="ce-title-icon" aria-hidden="true">🗺️</span>
            <span>{title}</span>
          </h3>
          {subtitle && <p className="ce-subtitle">{subtitle}</p>}
        </div>
        <div className="ce-header-meta">
          <span className="ce-badge">총 {steps.length}개 코스</span>
          {totalDuration && <span className="ce-badge ce-badge--accent">예상 {totalDuration}</span>}
          {variant === 'compact' && (
            <button
              type="button"
              className="ce-toggle-btn"
              onClick={() => setActiveIndex(isOpen ? -1 : 0)}
            >
              {isOpen ? '코스 접기 ▲' : '상세 보기 ▼'}
            </button>
          )}
        </div>
      </div>

      {/* Numbered Interactive Timeline */}
      <div className="ce-timeline-wrapper">
        <div className="ce-timeline-track">
          <div className="ce-timeline-line" />
          <div className="ce-timeline-nodes">
            {steps.map((step, idx) => {
              const isActive = idx === activeIndex;
              const isPassed = isOpen && idx < activeIndex;
              return (
                <button
                  type="button"
                  key={`${courseKey}-step-${idx}`}
                  className={`ce-node-btn ${isActive ? 'is-active' : ''} ${isPassed ? 'is-passed' : ''}`}
                  onClick={() => handleStepClick(idx)}
                  aria-pressed={isActive}
                  aria-label={`${idx + 1}번 ${step.name} 상세 보기`}
                >
                  <span className="ce-node-circle">{idx + 1}</span>
                  <span className="ce-node-label">{step.name}</span>
                  {step.duration && variant !== 'compact' && (
                    <span className="ce-node-time">{step.duration}</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Detail Area */}
      {isOpen && activeStep && (
        <div
          ref={detailRef}
          className={`ce-body ${mapImage && variant === 'palace' ? 'ce-body--with-map' : ''}`}
        >
          {/* Optional Map Column (Palaces) */}
          {mapImage && variant === 'palace' && (
            <div className="ce-map-card">
              <div className="ce-map-header">
                <span className="ce-map-label">전체 관람 동선 지도</span>
                <button
                  type="button"
                  className="ce-zoom-pill"
                  onClick={() => setLightbox({ src: mapImage, caption: mapAlt })}
                >
                  🔍 지도 크게 보기
                </button>
              </div>
              <div
                className="ce-map-img-wrap"
                onClick={() => setLightbox({ src: mapImage, caption: mapAlt })}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setLightbox({ src: mapImage, caption: mapAlt });
                  }
                }}
              >
                <img src={mapImage} alt={mapAlt} className="ce-map-img" />
              </div>
            </div>
          )}

          {/* Spot Detail Card (Photo + Rich Guide) */}
          <div
            key={`${courseKey}-detail-${activeIndex}`}
            className={`ce-detail-card ce-fade-in ${variant !== 'palace' ? 'ce-detail-card--split' : ''}`}
          >
            {/* Photo Box */}
            <div className="ce-photo-box">
              <div
                className="ce-photo-frame"
                onClick={() =>
                  setLightbox({
                    src: activeImageSrc,
                    caption: activeStep.imageCaption || activeStep.name,
                  })
                }
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setLightbox({
                      src: activeImageSrc,
                      caption: activeStep.imageCaption || activeStep.name,
                    });
                  }
                }}
              >
                <img
                  src={activeImageSrc}
                  alt={activeStep.imageCaption || activeStep.name}
                  className="ce-photo-img"
                  onError={() => handleImgError(activeIndex)}
                  loading="lazy"
                />
                <span className="ce-photo-step-tag">
                  STEP {String(activeIndex + 1).padStart(2, '0')}
                </span>
                <span className="ce-photo-zoom-hint">🔍 크게 보기</span>
              </div>
              {activeStep.imageCaption && (
                <div className="ce-photo-caption">{activeStep.imageCaption}</div>
              )}
            </div>

            {/* Text & Metadata Box */}
            <div className="ce-info-box">
              <div className="ce-spot-head">
                <div className="ce-spot-badges">
                  <span className="ce-step-pill">
                    {activeIndex + 1}번 코스
                  </span>
                  {activeStep.tag && (
                    <span className="ce-tag-pill">{activeStep.tag}</span>
                  )}
                </div>
                <h4 className="ce-spot-title">
                  {activeStep.name}
                  {activeStep.subtitle && (
                    <span className="ce-spot-subtitle">{activeStep.subtitle}</span>
                  )}
                </h4>
              </div>

              {(activeStep.duration || activeStep.moveInfo) && (
                <div className="ce-meta-row">
                  {activeStep.duration && (
                    <div className="ce-meta-item">
                      <span className="ce-meta-icon" aria-hidden="true">⏱️</span>
                      <span>관람 추천: <strong>{activeStep.duration}</strong></span>
                    </div>
                  )}
                  {activeStep.moveInfo && (
                    <div className="ce-meta-item">
                      <span className="ce-meta-icon" aria-hidden="true">🚶</span>
                      <span>{activeStep.moveInfo}</span>
                    </div>
                  )}
                </div>
              )}

              <p className="ce-spot-desc">{activeStep.desc}</p>

              {activeStep.highlights && activeStep.highlights.length > 0 && (
                <div className="ce-highlights">
                  <div className="ce-highlights-title">핵심 관람 포인트</div>
                  <ul className="ce-highlights-list">
                    {activeStep.highlights.map((point, pIdx) => (
                      <li key={pIdx}>{point}</li>
                    ))}
                  </ul>
                </div>
              )}

              {activeStep.tip && (
                <div className="ce-tip-box">
                  <span className="ce-tip-badge">💡 관람 & 촬영 팁</span>
                  <p className="ce-tip-text">{activeStep.tip}</p>
                </div>
              )}

              {/* Step Navigator */}
              <div className="ce-navigator">
                <button
                  type="button"
                  className="ce-nav-btn"
                  onClick={handlePrev}
                  disabled={activeIndex === 0}
                >
                  ← 이전 장소
                </button>
                <span className="ce-nav-progress">
                  <strong>{activeIndex + 1}</strong> / {steps.length}
                </span>
                <button
                  type="button"
                  className="ce-nav-btn ce-nav-btn--primary"
                  onClick={handleNext}
                  disabled={activeIndex === steps.length - 1}
                >
                  다음 장소 →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Lightbox Modal */}
      {lightbox && (
        <div
          className="ce-lightbox-backdrop"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.caption}
        >
          <div className="ce-lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="ce-lightbox-close"
              onClick={() => setLightbox(null)}
              aria-label="닫기"
            >
              ✕
            </button>
            <img src={lightbox.src} alt={lightbox.caption} className="ce-lightbox-img" />
            {lightbox.caption && (
              <div className="ce-lightbox-caption">{lightbox.caption}</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default CourseExplorer;
