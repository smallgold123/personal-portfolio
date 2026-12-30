import { Link } from "react-router-dom";
import "../styles/pages.css";

const base = "/images/qingshan-project";

const sections = [
{
  number: "01",
  en: "網站企劃與內容製作",
  title: "UI/UX 設計與內容規劃",
  intro: "讓文化資訊有更容易親近的入口。",
  description:
    "以艋舺青山宮文化為核心，參與專題網站的內容企劃、架構規劃與視覺呈現。從首頁沉浸式故事、文化探索、影音專區到互動體驗，整合不同形式的數位內容，建立循序漸進的文化認識途徑，讓第一次接觸青山宮文化的使用者也能輕鬆理解。",
  images: [
    ["website/website-01.jpg", "專題網站首頁"],
    ["website/website-02.jpg", "網站內容與功能呈現"],
  ],
},
{
  number: "02",
  en: "社群經營與視覺傳播",
  title: "社群內容企劃與貼文設計",
  intro: "讓傳統文化成為日常交流的話題。",
  description:
    "參與專題社群的內容企劃、貼文設計與日常經營，透過 Instagram 與 Threads 規劃不同形式的文化主題內容。將青山宮的歷史故事、民俗知識與信仰文化轉化為容易閱讀及分享的圖文，並運用社群互動提高內容觸及，讓傳統文化有機會成為大眾日常交流的一部分。",
  images: [
    ["social/social-01.jpg", "Instagram 社群貼文設計"],
    ["social/social-02.jpg", "Threads 社群內容與互動"],
  ],
},
{
  number: "03",
  en: "展覽企劃與空間呈現",
  title: "實體展覽與成果呈現",
  intro: "從數位內容延伸到真實場域。",
  description:
    "參與專題成果展的整體規劃與執行，將文化研究、網站內容及數位成果轉化為實體展示。從展覽主題發想、展示內容安排、視覺配置到現場布置，整合不同媒介與展示形式，讓觀眾能透過實際參觀，更直觀地認識艋舺青山宮的歷史與文化。",
  images: [
    ["exhibition/exhibition-01.jpg", "專題實體展覽現場"],
    ["exhibition/exhibition-02.jpg", "展覽展示與視覺規劃"],
  ],
},
{
  number: "04",
  en: "全景影像與導覽規劃",
  title: "720° 全景導覽",
  intro: "讓使用者透過畫面走進文化場域。",
  description:
    "參與青山宮全景導覽內容的規劃與製作，運用全景影像記錄文化場域的空間樣貌，將實際環境轉化為線上探索體驗。透過不同視角的切換與場景串聯，讓使用者不受實際地點限制，也能在線上認識青山宮的空間特色與文化氛圍。",
  images: [
    ["panorama/panorama-01.jpg", "全景導覽操作畫面"],
    ["panorama/panorama-02.jpg", "青山宮全景場景"],
  ],
},
{
  number: "05",
  en: "遊戲企劃與互動設計",
  title: "互動遊戲《青山行傳：故事啟程》",
  intro: "讓文化知識透過互動變得有趣。",
  description:
    "以艋舺青山宮的歷史與民俗文化為背景，參與遊戲主題發想、內容企劃與互動體驗設計。將文化故事融入遊戲情境與任務之中，透過角色、關卡及任務引導使用者探索相關知識，讓文化不再只是單向閱讀，而是能透過遊戲參與與體驗。",
  images: [
    ["game/game-01.jpg", "遊戲主畫面與視覺呈現"],
    ["game/game-02.jpg", "遊戲任務與互動畫面"],
  ],
},
{
  number: "06",
  en: "文化推廣與現場執行",
  title: "實體體驗與活動規劃",
  intro: "讓文化知識透過實際參與變得生動。",
  description:
    "參與專題實體體驗活動的企劃與執行，將青山宮文化轉化為能親身參與的活動內容。從體驗主題、活動流程到現場執行，透過實際互動與文化體驗，讓參與者在動手體驗的過程中認識傳統民俗，拉近文化與大眾之間的距離。",
  images: [
    ["event/event-01.jpg", "實體文化體驗活動"],
    ["event/event-02.jpg", "活動現場與參與情形"],
  ],
},
];

function QingshanDetail() {
  return (
    <main className="editorial-project">
      {/* 封面 */}
      <section className="editorial-cover">
        <div className="editorial-cover-text">
          <Link to="/portfolio" className="editorial-back">
            ← 返回作品集
          </Link>

          <p className="editorial-kicker">
            艋舺青山宮文化傳承專題
          </p>

          <h1>
            從認識文化開始，
            <br />
           開啟傳承的下一步。
          </h1>

          <p className="editorial-cover-en">
            《青山qingshan》
          </p>

          <p className="editorial-cover-description">
            以數位內容為媒介，讓傳統文化走進新世代的生活。
            從文化研究、網站企劃到互動體驗與實體展覽，
            探索傳統信仰文化的當代表達方式。
          </p>

          <div className="editorial-cover-meta">
            <span>畢業專題</span>
            <span>五人團隊</span>
            <span>專案經理</span>
          </div>
        </div>

        <div className="editorial-cover-image">
          <img
            src={`${base}/cover/cover-01.jpg`}
            alt="艋舺青山宮文化傳承專題封面"
          />
          <span>01 / 專題主視覺海報</span>
        </div>
      </section>

{/* 專案介紹 */}
<section className="editorial-intro">
  <div className="editorial-intro-heading">
    <p className="editorial-label">專題理念</p>

    <span className="editorial-intro-number">01</span>

    <h2>
      讓文化不只是被看見，
      <br/>而是能被理解與參與。
    </h2>

    <div className="editorial-intro-line"></div>
    <p className="editorial-intro-caption">
      文化 · 連結 · 傳承
    </p>
  </div>

  <div className="editorial-intro-text">
    <span className="editorial-intro-subtitle">
      從傳統文化出發，尋找與當代生活的連結。
    </span>

    <p>
      傳統文化並不是與年輕世代無關，而是隨著時代改變，
      大家接觸與認識文化的方式也有所不同。

      因此，本專題以艋舺青山宮為主題，嘗試透過數位傳播、
      視覺設計與互動體驗，將文化知識轉化為更容易親近的內容，
      讓第一次接觸青山宮文化的人，也能找到理解與參與的入口。
    </p>

<div className="editorial-intro-quote">
  <span>初始目標</span>
  <h3>
    守護傳統，
    <br />
    點亮新世代。
  </h3>
  <div className="editorial-quote-line"></div>
  <p>讓文化在理解與參與之中，持續延續。</p>
</div>
  </div>
</section>

      {/* 專案資訊 */}
<section className="editorial-facts">
  <div>
    <span>專案類型</span>
    <strong>大學畢業專題</strong>
  </div>
  <div>
    <span>團隊規模</span>
    <strong>五人團隊</strong>
  </div>
  <div>
    <span>擔任職務</span>
    <strong>專案經理</strong>
  </div>
  <div>
    <span>專題方向</span>
    <strong>文化傳承 × 數位傳播</strong>
  </div>
</section>

{/* 我的角色 */}
<section className="editorial-role">
  <div className="editorial-role-left">
    <div className="editorial-role-number">
      我做了甚麼？
    </div>

    <div className="editorial-role-photo">
      <img
        src="/images/qingshan-project/Photo/photo.jpg"
        alt="我在畢業專題成果展的參與紀錄"
        loading="lazy"
      />
      <span>展覽現場・個人紀錄</span>
    </div>
  </div>

  <div className="editorial-role-content">
    <p className="editorial-label">專案統籌與實際執行</p>
    <h2>專案經理</h2>
    <p>
      擔任整個專案的專案經理，負責整體專題方向規劃、
      工作分配、進度追蹤與團隊溝通，同時實際參與各項內容的企劃與製作。
      從文化資料整理、網站內容規劃、社群視覺設計，
      到互動體驗及實體展覽，皆參與其中，
      將不同領域的工作整合為完整的文化傳播專案。
    </p>
    <div className="editorial-tags">
      <span>專案管理</span>
      <span>企劃統籌</span>
      <span>團隊協作</span>
      <span>視覺設計</span>
      <span>數位內容</span>
      <span>社群經營</span>
      <span>展覽策劃</span>
      <span>活動執行</span>
    </div>
  </div>
</section>

      {/* 六大成果展示 */}
      <section className="editorial-work">
<div className="editorial-work-heading">
  <p className="editorial-label">專題成果</p>
  <h2>
    從數位內容到實體體驗，展現文化傳播的多元面貌。
  </h2>
  <p>
    本專題以艋舺青山宮的歷史、信仰與民俗文化為核心，結合網站設計、社群經營、視覺傳播、實體展覽、全景導覽、
  互動遊戲與文化體驗等多元形式，將文化研究轉化為不同媒介的內容與體驗。從數位資訊的整理與呈現，到實體場域的展示與互動，
  嘗試以更貼近當代生活的方式，讓大眾認識青山宮的文化特色，也讓傳統文化在數位時代中找到更多被看見、理解與參與的可能。
  </p>
</div>

        {sections.map((section, index) => (
          <article
            className={`editorial-section ${
              index % 2 === 1 ? "editorial-section-reverse" : ""
            }`}
            key={section.number}
          >
            <div className="editorial-section-copy">
              <p className="editorial-section-number">
                {section.number} / {section.en}
              </p>
              <h3>{section.title}</h3>
              <h4>{section.intro}</h4>
              <p className="editorial-section-description">
                {section.description}
              </p>
            </div>

            <div className="editorial-section-gallery">

              {section.images.map((image, imageIndex) => (
                <figure
                  className={`editorial-figure editorial-figure-${imageIndex + 1}`}
                  key={image[0]}
                >
                  <img
                    src={`${base}/${image[0]}`}
                    alt={image[1]}
                    loading="lazy"
                  />
                  <figcaption>
                    <span>{section.number}.{imageIndex + 1}</span>
                    {image[1]}
                  </figcaption>
                </figure>
              ))}
            </div>
          </article>
        ))}
      </section>

 {/* 專案收穫 */}
<section className="editorial-learning">
  <div className="editorial-learning-heading">
    <p className="editorial-label">專案收穫</p>
    <h2>做完這個專案後的收穫</h2>
    <p>
      從專案規劃到實際執行，在團隊合作與跨領域實踐的過程中，
      累積了不同面向的經驗，也更加理解內容如何被設計、傳遞與接收。
    </p>
  </div>

  <div className="editorial-learning-grid">
    <article>
      <span>01</span>
      <h3>跨領域整合</h3>
      <p>
        將文化研究、視覺設計、數位工具與內容企劃整合，
        學習從不同角度思考專案需求，並將多元成果串連成
        具有一致方向的完整作品。
      </p>
    </article>

    <article>
      <span>02</span>
      <h3>團隊協作</h3>
      <p>
        透過六人團隊的溝通與工作協調，學習安排任務、
        掌握執行進度，並在不同想法之間取得共識，
        共同推動專案完成。
      </p>
    </article>

    <article>
      <span>03</span>
      <h3>受眾思考</h3>
      <p>
        從使用者角度思考資訊如何呈現與傳遞，
        讓文化內容不只是完整地被展示，
        也能讓不同背景的受眾理解並產生興趣。
      </p>
    </article>
  </div>
</section>

      {/* 頁尾 */}
      <section className="editorial-ending">
        <p className="editorial-label">感謝你的觀看</p>
        <h2>讓好的內容，持續被看見。</h2>
        <Link to="/portfolio" className="editorial-ending-link">
          返回作品集 <span>→</span>
        </Link>
      </section>
    </main>
  );
}

export default QingshanDetail;
