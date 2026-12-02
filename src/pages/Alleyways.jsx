import { alleywaysData } from '../data/alleywaysCourses';
import CourseExplorer from '../components/CourseExplorer';
import './Alleyways.css';

const Alleyways = () => {
  return (
    <section className="section">
      <div className="container">
        <h2 className="section-title">소소한 골목길</h2>
        <p className="section-subtitle">시간이 머무는 정겨운 길목에서 만나는 새로운 이야기</p>

        <div className="magazine-layout">
          {alleywaysData.map((alley, index) => (
            <section key={alley.id} className="alleyway-story">
              <article className={`magazine-article ${index % 2 === 1 ? 'is-reversed' : ''}`}>
                <div className="magazine-img-wrapper">
                  <img src={alley.image} alt={alley.imageAlt} />
                </div>
                <div className="magazine-content">
                  <div className="article-category">{alley.category}</div>
                  <h3 className="article-title">
                    {alley.titleLines[0]}
                    <br />
                    {alley.titleLines[1]}
                  </h3>
                  <p className="article-text">{alley.intro}</p>
                  <div className="course-summary-pill">
                    <span>🚶 추천 산책 동선 ({alley.steps.length}곳 · {alley.totalDuration})</span>
                    <p>{alley.steps.map((s) => s.name).join(' ➔ ')}</p>
                  </div>
                </div>
              </article>

              <div className="alleyway-course-card">
                <CourseExplorer
                  variant="standard"
                  title={`${alley.imageAlt} 추천 관람·산책 코스`}
                  subtitle="번호를 클릭해 골목 지점별 상세 이야기와 현장 사진을 확인해 보세요"
                  steps={alley.steps}
                  fallbackImage={alley.image}
                  totalDuration={alley.totalDuration}
                  courseKey={`alley-${alley.id}`}
                  defaultOpen={true}
                />
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Alleyways;
