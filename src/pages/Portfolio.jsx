
import { Link } from "react-router-dom";
import "../styles/pages.css";

function Portfolio() {
  return (
    <main className="portfolio-page">

      {/* 頁面標題 */}
      <section className="page-hero">
        <div className="container">
          <p className="section-label">個人作品集 / 04</p>
          <h1>讓文化成為靈感，讓創作留下價值<span>.</span></h1>
          <p>
            從文化專題到視覺設計，記錄每一次觀察、思考與實踐，讓想法透過不同形式成為作品。
          </p>
        </div>
      </section>

      {/* 作品列表 */}
      <section className="portfolio-section">
        <div className="container">


          {/* 01 青山宮文化傳承 */}
          <article className="portfolio-feature">

            <Link
              to="/portfolio/qingshan"
              className="portfolio-feature-image"
              aria-label="查看《青山qingshan》"
            >
              <img
                src="/images/qingshan-project/cover.jpg"
                alt="艋舺青山宮文化傳承畢業專題"
              />
              <span className="portfolio-feature-number">01</span>
            </Link>

            <div className="portfolio-feature-content">
              <p className="portfolio-type">
                大學畢業專題
              </p>

              <h3>《青山qingshan》</h3>

              <p>
                以傳統文化為核心，結合數位內容、
                社群經營、互動體驗與實體展覽，
                探索傳統文化的現代傳播方式。
              </p>

              <div className="portfolio-tags">
                <span>專案管理</span>
                <span>網站企劃</span>
                <span>社群經營</span>
                <span>數位策展</span>
              </div>

              <Link
                to="/portfolio/qingshan"
                className="portfolio-detail-link"
              >
                探索專題內容 <span>→</span>
              </Link>
            </div>
          </article>

          {/* 02 民俗文化活動海報設計 */}
          <article className="portfolio-feature portfolio-feature-poster">

            <Link
              to="/portfolio/poster"
              className="portfolio-feature-image"
              aria-label="查看民俗文化活動海報設計"
            >
              <img
                src="/images/design/poster-01.jpg"
                alt="民俗文化活動海報設計作品"
              />
              <span className="portfolio-feature-number">02</span>
            </Link>

            <div className="portfolio-feature-content">
              <p className="portfolio-type">
                自由接案 / 平面設計
              </p>

              <h3>民俗文化・活動海報設計</h3>

              <p>
                以民俗文化與傳統活動為創作方向，
                透過主題發想、色彩搭配與視覺編排，
                將活動特色轉化為具有辨識度的平面作品。
              </p>

              <div className="portfolio-tags">
                <span>平面設計</span>
                <span>海報設計</span>
                <span>視覺編排</span>
                <span>文化創意</span>
              </div>

              <Link
                to="/portfolio/poster"
                className="portfolio-detail-link"
              >
                探索設計作品 <span>→</span>
              </Link>
            </div>
          </article>

        </div>
      </section>

    </main>
  );
}

export default Portfolio;
