
import { Link } from 'react-router-dom'
import '../styles/pages.css'

const featuredWorks = [
  {
    number: '01',
    category: 'CULTURAL DIGITAL PROJECT',
    title: '艋舺青山宮文化傳承',
    description:
      '以數位內容與互動體驗為核心，探索傳統文化的現代傳播方式。',
    tags: ['專案管理', '網站企劃', '數位策展'],
    path: '/portfolio/qingshan',
  },
  {
    number: '02',
    category: 'VISUAL DESIGN',
    title: '視覺設計與平面推廣',
    description:
      '透過視覺設計與平面創作，傳遞品牌價值與資訊。',
    tags: ['社群經營', '內容企劃', '視覺設計'],
    path: '/portfolio',
  },
  {
    number: '03',
    category: 'EVENT & EXHIBITION',
    title: '活動企劃與展覽執行',
    description:
      '結合文化內容、現場規劃與團隊協作，將企劃轉化為實際體驗。',
    tags: ['活動企劃', '展覽規劃', '團隊協作'],
    path: '/experience',
  },
]

function Home() {
  return (
    <main className="home-page">

      {/* Hero 主視覺 */}
      <section className="hero">
        <div className="container hero-container">

          <div className="hero-content">
            <p className="hero-label">
              個人履歷與作品集 / 2003-2026
            </p>

            <h1>
              任皓煒<span>.</span>
            </h1>

            <h2>
              數位內容與視覺傳播
            </h2>

            <p className="hero-description">
              以內容整合、視覺設計與數位傳播，
              將想法轉化為有價值的體驗。
              專注於數位內容、品牌視覺與活動企劃，
              持續探索創意與傳播的更多可能。
            </p>

            <div className="hero-tags">
              <span>視覺設計</span>
              <span>數位內容</span>
              <span>專案規劃</span>
            </div>

            <div className="hero-buttons">
              <Link to="/portfolio" className="btn">
                觀看我的作品 →
              </Link>

              <Link to="/about" className="btn btn-outline">
                關於我
              </Link>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-visual-frame">
              <span className="visual-number">01 / 個人關鍵字</span>

              <span className="visual-text">
                整合力-Integration<br />
                創造力-Creativity<br />
                執行力-Execution
              </span>

              <div className="visual-circle"></div>
            </div>
          </div>

        </div>
      </section>

      {/* 個人理念 */}
      <section className="intro-section">
        <div className="container intro-container">

          <div>
            <p className="section-label">
              ABOUT MY APPROACH / 我的理念
            </p>

            <h2>
              讓內容被看見，<br />
              讓創意產生價值。
            </h2>
          </div>

          <p className="intro-description">
            從視覺設計、數位內容到活動企劃，
            我喜歡將不同領域的想法整合，
            打造具有溝通力與實際價值的作品。
            我相信好的設計不只是視覺呈現，
            更是讓資訊被理解、讓想法被傳遞。
          </p>

        </div>
      </section>

      {/* 精選作品 */}
      <section className="featured-section">
        <div className="container">

          <div className="section-heading">
            <div>
              <p className="section-label">
                SELECTED WORKS / 精選作品
              </p>
              <h2>從想法到實踐。</h2>
            </div>

            <Link to="/portfolio" className="text-link">
              查看全部作品 →
            </Link>
          </div>

          <div className="featured-grid">
            {featuredWorks.map((work) => (
              <article className="work-card" key={work.number}>

                <div className="work-card-visual">
                  <span className="work-number">
                    {work.number}
                  </span>
                  <span className="work-visual-word">
                    {work.category.split(' ')[0]}
                  </span>
                  <span className="work-visual-caption">
                    SELECTED PROJECT
                  </span>
                </div>

                <div className="work-card-content">
                  <p className="work-category">
                    {work.category}
                  </p>

                  <h3>{work.title}</h3>

                  <p className="work-description">
                    {work.description}
                  </p>

                  <div className="work-tags">
                    {work.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  <Link to={work.path} className="work-link">
                    查看專案內容 →
                  </Link>
                </div>

              </article>
            ))}
          </div>

        </div>
      </section>

      {/* 聯絡引導 */}
      <section className="contact-banner">
        <div className="container contact-banner-content">
          <div>
            <p className="section-label">
              LET'S WORK TOGETHER
            </p>
            <h2>讓我們一起創造新的可能。</h2>
          </div>

          <Link to="/contact" className="btn">
            與我聯絡 →
          </Link>
        </div>
      </section>

    </main>
  )
}

export default Home
