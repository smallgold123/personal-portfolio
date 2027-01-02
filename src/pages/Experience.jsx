
import '../styles/pages.css'

function Experience() {
  return (
    <main className="experience-page">

      {/* 頁面標題 */}
      <section className="page-hero">
        <div className="container">
          <p className="section-label">經歷 / 03</p>
          <h1>每一段參與，都成為成長的養分<span>.</span></h1>
          <p>從國際文化交流、傳統文化活動到校園專題，  在不同的參與經驗中累積企劃、溝通與執行能力。</p>
        </div>
      </section>

      {/* 第一區：國際文化交流與公開演出 */}
      <section className="experience-section">
        <div className="container">
          <div className="experience-heading">
            <p className="section-label">01 / 國際文化交流與公開演出</p>
            <h2>讓文化跨越疆界，讓台灣被世界看見。</h2>
            <p>透過文化展演，參與台灣文化的國際交流與推廣。</p>
          </div>

          <article className="experience-card">
            <div className="experience-image">
              <img
                src="/images/international/taiwan-day/cover.jpg"
                alt="2026 Taiwan Day 歐洲文化交流活動"
              />
            </div>
            <div className="experience-content">
              <span className="experience-year">2026 年 9 月 7 日－9 月 16 日</span>
              <h3>Taiwan Day 歐洲文化交流活動</h3>
              <p className="experience-organization">
                隨中華文化總會前往波蘭、捷克
              </p>
              <p>
                以表演團隊成員的身分參與海外文化交流活動，
                透過文化展演參與台灣文化的國際交流與推廣。
              </p>
              <div className="experience-tags">
                <span>國際交流</span>
                <span>文化展演</span>
                <span>跨文化溝通</span>
              </div>
            </div>
          </article>

          <article className="experience-card reverse">
            <div className="experience-image">
              <img
                src="/images/international/new-year/newyear.jpg"
                alt="總統府前廣場元旦演出"
              />
            </div>
            <div className="experience-content">
              <span className="experience-year">2027 年 1 月 1 日</span>
              <h3>元旦總統府前廣場演出</h3>
              <p className="experience-organization">
                台灣・總統府前廣場
              </p>
              <p>
                參與元旦公開演出，透過現場展演參與大型文化活動，
                累積公開演出與團隊合作經驗。
              </p>
              <div className="experience-tags">
                <span>公開演出</span>
                <span>活動參與</span>
                <span>團隊合作</span>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* 第二區：民俗文化與團隊實務 */}
      <section className="experience-section experience-alt">
        <div className="container">
          <div className="experience-heading">
            <p className="section-label">02 / 民俗文化與團隊實務</p>
            <h2>讓傳統融入生活，讓文化持續傳承。</h2>
            <p>從長期參與到活動執行，在實踐中延續民俗文化的價值。</p>
          </div>

          <article className="experience-card">
            <div className="experience-image">
              <img
                src="/images/temple-experience/cover.jpg"
                alt="青山會神將班遶境活動"
              />
            </div>
            <div className="experience-content">
              <span className="experience-year">2020- 現今</span>
              <h3>艋舺青山宮青山會神將班</h3>
              <p className="experience-organization">副組長｜2023 — 至今</p>
              <p>
                長期參與神將班日常活動與民俗文化實務，
                每年協助年度遶境活動規劃、人員安排及現場執行，參與約百人規模的團隊協作。
              </p>
              <div className="experience-tags">
                <span>活動規劃</span>
                <span>人員統籌</span>
                <span>現場執行</span>
              </div>
            </div>
          </article>
          <article className="experience-card reverse">
            <div className="experience-image">
              <img
                src="/images/temple-experience/cover-02.jpg"
                alt="台北市第11次童軍大露營"
              />
            </div>
            <div className="experience-content">
              <span className="experience-year">2026 年 7 月 3 日－7 月 7 日</span>
              <h3>台北市第11次童軍大露營</h3>
              <p className="experience-organization">
                活動講師｜在地文化教學體驗
              </p>
              <p>
                擔任活動講師，向參與童軍介紹艋舺青山宮的歷史與民俗文化，並帶領學童透過實際體驗認識傳統文化，讓文化知識從講解延伸至互動學習。
              </p>
              <div className="experience-tags">
                <span>文化導覽</span>
                <span>文化推廣</span>
                <span>教學表達</span>
              </div>
            </div>
          </article>
          
        </div>
      </section>

      {/* 第三區：大學專案 */}
      <section className="experience-section">
        <div className="container">
          <div className="experience-heading">
            <p className="section-label">03 / 大學專案與實作經驗</p>
            <h2>讓文化走進數位，讓故事持續流傳。</h2>
            <p>結合資訊傳播、數位內容與文化研究，將傳統文化轉化為容易接觸的數位體驗。</p>
          </div>

          <article className="experience-card">
            <div className="experience-image">
              <img
                src="/images/project/project.jpg"
                alt="艋舺青山宮文化傳承畢業專題"
              />
            </div>
            <div className="experience-content">
              <span className="experience-year">2022 — 2026</span>
              <h3>《青山qingshan》</h3>
              <p className="experience-organization">
                世新資傳111級畢業成果展｜專題負責人/專案經理
              </p>
              <p>
                帶領五人團隊進行文化研究與數位內容企劃，
                整合網站設計、社群經營、互動體驗及實體展覽，
                探索傳統文化的數位傳播方式。
              </p>
              <div className="experience-tags">
                <span>專案管理</span>
                <span>網站企劃</span>
                <span>社群經營</span>
                <span>數位策展</span>
              </div>
            </div>
          </article>
        </div>
      </section>

    </main>
  )
}

export default Experience
