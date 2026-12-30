
import '../styles/pages.css'

function About() {
  return (
    <main className="about-page">

      {/* 頁面標題 */}
      <section className="page-hero">
        <div className="container">
          <p className="section-label">關於我 / 02</p>
          <h1>讓想法成為作品，讓故事持續發生<span>.</span></h1>
          <p>從觀察、創作到實踐，探索內容與文化的更多可能。透過自我介紹，認識我的成長背景、求學歷程、專業能力與實務經驗。</p>
        </div>
      </section>

      {/* 個人介紹 */}
      <section className="about-intro">
        <div className="container about-intro-grid">
<div className="about-profile">
  <div className="profile-placeholder">
    <img
      src="/images/profile/profile.jpg"
      alt="個人形象照片"
    />
    <div className="profile-photo-caption">
      <span>任皓煒</span>
      <small>Hao Wei, Jen <br></br>2003/09/09</small>
    </div>
  </div>
</div>

          <div className="about-content">
            <p className="section-label">我是誰？</p>

            <h2>
              用內容傳遞想法，用設計創造價值。
            </h2>

            <p>
              我是任皓煒，畢業於世新大學資訊傳播學系。
              在學期間，我持續探索資訊傳播、數位內容、
              視覺設計與社群經營之間的連結。
            </p>

            <p>
              我喜歡從觀察與企劃出發，將複雜的資訊整理成
              容易理解的內容，並透過視覺設計與數位工具，
              讓想法轉化成具有溝通力的作品。
            </p>

            <p>
              未來希望持續投入視覺設計、數位內容、
              活動企劃與文化創意相關領域，
              累積更多實務經驗。
            </p>
          </div>

        </div>
      </section>

      {/* 學歷 */}
      
{/* 學歷背景 */}
<section className="about-education">
  <div className="container">

    <div className="education-heading">
      <p className="section-label">教育背景 / 01</p>
      <h2>最高學歷</h2>
    </div>

    <div className="education-card">

      <div className="education-top">
        <div className="education-school">
          <span className="education-year">2022 — 2026</span>
          <h3>世新大學資訊傳播學系</h3>
          <p>學士學位</p>
        </div>

        <div className="education-score-group">

  <div className="education-score">
    <span>累積學業平均</span>
    <strong>80.9</strong>
    <small>/ 100 分</small>
  </div>

  <div className="education-score education-gpa">
    <span>學業成績平均績點</span>
    <strong>3.5</strong>
    <small>/ 4.00</small>
  </div>

</div>
      </div>
      

      <div className="education-details">

       <div className="education-field">
  <span className="education-label">專業領域</span>
  <h4>跨領域學習</h4>
  <p>資訊傳播、數位內容</p>
  <p>視覺設計、網路傳播</p>
</div>

<div className="education-learning">
  <span className="education-label">學習方向</span>
  <h4>專業能力培養</h4>
  <ul>
    <li>數位內容企劃與整合</li>
    <li>社群經營與網路傳播</li>
    <li>視覺設計與資訊編排</li>
    <li>生成式 AI 與數位應用</li>
  </ul>
</div>

      </div>

    </div>
  </div>
</section>


 {/* 專業特質 */}
<section className="about-traits">
  <div className="container">
    <div className="traits-heading">
      <p className="section-label">我的優勢 / 03</p>
      <h2>專業特質</h2>
      <p>結合內容思考、視覺表達與數位應用，將想法轉化為具體成果。</p>
    </div>

    <div className="traits-grid">
      <article className="trait-card">
        <span className="trait-number">01</span>
        <h3>內容整合</h3>
        <p>將不同資訊整理成有脈絡、容易理解的內容，讓資訊更有效地傳達。</p>
      </article>

      <article className="trait-card">
        <span className="trait-number">02</span>
        <h3>視覺表達</h3>
        <p>運用視覺設計與資訊編排，提升內容的辨識度與溝通效果。</p>
      </article>

      <article className="trait-card">
        <span className="trait-number">03</span>
        <h3>數位應用</h3>
        <p>探索數位工具與生成式 AI，將新技術運用於內容創作與工作流程。</p>
      </article>

      <article className="trait-card">
        <span className="trait-number">04</span>
        <h3>企劃執行</h3>
        <p>從需求觀察與構想到實際執行，重視細節、溝通與整體成果。</p>
      </article>
    </div>
  </div>
</section>

    </main>
  )
}

export default About
