
import { Link } from "react-router-dom";
import { useState } from "react";
import "../styles/pages.css";

const skillGroups = [
  {
    number: "01",
    title: "社群經營與內容企劃",
    subtitle: "讓內容被看見，讓故事被理解",
    description:
      "從主題發想到內容規劃，結合社群平台特性與視覺溝通，將文化故事轉化為容易接觸、理解與分享的數位內容。",
    skills: ["社群平台經營", "內容企劃", "貼文編排", "受眾互動", "成效觀察"],
    experience: "艋舺青山宮文化傳承｜社群經營與內容企劃",
    shape: "circle",
  },
  {
    number: "02",
    title: "視覺設計與資訊整合",
    subtitle: "讓資訊成為具有特色的視覺",
    description:
      "從設計主題、色彩搭配到版面編排，將不同資訊整理成清楚且具有辨識度的視覺作品，兼顧內容傳達與整體美感。",
    skills: ["平面設計", "活動海報", "視覺編排", "資訊整理", "文化轉譯"],
    experience: "民俗文化活動海報｜平面視覺設計",
    shape: "square",
  },
  {
    number: "03",
    title: "影音製作與數位內容",
    subtitle: "用影像記錄，讓內容更有溫度",
    description:
      "透過影像拍攝、素材整理與影音剪輯，記錄活動現場及文化內容，將不同素材組織成具有脈絡與故事性的數位作品。",
    skills: ["影像拍攝", "影音剪輯", "影像敘事", "素材整理"],
    experience: "文化活動紀錄｜影音內容製作",
    shape: "diamond",
  },
  {
    number: "04",
    title: "網頁設計與數位應用",
    subtitle: "讓數位工具成為文化的入口",
    description:
      "結合網站架構、內容規劃與數位工具，將文化資訊轉化為容易理解的數位體驗，拓展內容呈現與互動的可能性。",
    skills: ["網頁設計", "網站內容規劃", "全景導覽", "生成式 AI 應用"],
    experience: "艋舺青山宮文化傳承｜網站與互動體驗",
    shape: "arc",
  },
  {
    number: "05",
    title: "活動企劃與執行",
    subtitle: "從團隊合作到現場實踐",
    description:
      "參與活動前期規劃、工作分配、現場協調與執行，透過團隊合作及溝通整合，讓活動構想逐步落實。",
    skills: ["活動策劃", "展覽規劃", "現場執行", "團隊協作", "溝通協調"],
    experience: "青山會神將班｜活動規劃與執行",
    shape: "circle",
  },
];

function Skills() {
  const [selectedSkill, setSelectedSkill] = useState(null);

  return (
    <main className="skills-page">
      {/* 頁面開場 */}
      <section className="page-hero">
        <div className="container">
          <p className="skills-eyebrow">專業技能 / 04</p>

          <h1>
            以專業整合能力，讓創意實踐<span>.</span>
          </h1>

          <p className="skills-intro">
            整合企劃、設計、數位內容與活動執行等多元能力，透過實際專案與團隊合作，將想法轉化為具體成果，讓創意不只停留在構想，更能真正落實。
          </p>
        </div>
      </section>

      {/* 五大專業能力探索地圖 */}
      <section className="skills-detail-section">
        <div className="skills-section-heading">
          <span className="skills-section-number">01 / 能力探索地圖</span>
          <h2>我的專業能力</h2>
          <p>
            從內容企劃、視覺創作到活動實踐，點擊地圖上的目的地，探索我的五大專業領域。
          </p>
        </div>

        <div className="skills-explore-map">
          <div className="skills-map-compass">
            <span>N</span>
            <div>✦</div>
            <small>探索方向</small>
          </div>

         <svg
  className="skills-map-route"
  viewBox="0 0 1000 700"
  preserveAspectRatio="none"
  aria-hidden="true"
>
  <path
    className="skills-map-road-shadow"
    d="
      M 110 190
      C 250 100, 340 250, 470 260
      C 590 270, 690 180, 790 250
      C 900 330, 820 440, 700 465
      C 570 490, 570 570, 430 570
      C 300 570, 260 475, 150 510
    "
  />
  <path
    className="skills-map-road"
    d="
      M 110 190
      C 250 100, 340 250, 470 260
      C 590 270, 690 180, 790 250
      C 900 330, 820 440, 700 465
      C 570 490, 570 570, 430 570
      C 300 570, 260 475, 150 510
    "
  />
  <path
  className="skills-map-road-dashes"
  d="
    M 110 190
    C 250 100, 340 250, 470 260
    C 590 270, 690 180, 790 250
    C 900 330, 820 440, 700 465
    C 570 490, 570 570, 430 570
    C 300 570, 260 475, 150 510
  "
/>
</svg>

          {/* 五個可點擊的能力地標 */}
          {skillGroups.map((group) => (
            <button
              type="button"
              key={group.number}
              onClick={() => setSelectedSkill(group)}
              className={`skills-map-destination destination-${group.number} destination-${group.shape}`}
            >
              <span className="destination-number">{group.number}</span>

              <span className="destination-marker">
                {group.number === "01" && "✉"}
                {group.number === "02" && "✎"}
                {group.number === "03" && "▶"}
                {group.number === "04" && "⌘"}
                {group.number === "05" && "⚑"}
              </span>

              <strong>{group.title}</strong>
              <small>點擊探索 ↗</small>
            </button>
          ))}

          <div className="skills-map-stamp">MY SKILL MAP</div>

        </div>
      </section>

       {/* 點擊地標後顯示介紹視窗 */}
          
{selectedSkill && (
  <div
    className="skills-map-modal-backdrop"
    onClick={() => setSelectedSkill(null)}
  >
    <div
      className="skills-map-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="skills-modal-title"
      onClick={(event) => event.stopPropagation()}
    >
      {/* 手札上方裝飾 */}
      <div className="skills-modal-top">
        <span>FIELD NOTES</span>
        <span>專業探索紀錄</span>
      </div>

      {/* 編號與印章 */}
      <div className="skills-modal-meta">
        <span className="skills-map-modal-number">
          NO. {selectedSkill.number}
        </span>
        <span className="skills-modal-stamp">SKILL RECORD</span>
      </div>

      {/* 標題 */}
      <div className="skills-modal-heading">
        <p>探索領域 / EXPLORE SKILLS</p>
        <h3 id="skills-modal-title">{selectedSkill.title}</h3>
        <h4>{selectedSkill.subtitle}</h4>
      </div>

      <div className="skills-modal-divider">
        <span>✦</span>
      </div>

      {/* 內容介紹 */}
      <div className="skills-modal-description">
        <span className="skills-modal-section-label">ABOUT THIS SKILL</span>
        <p>{selectedSkill.description}</p>
      </div>

      {/* 技能標籤 */}
      <div className="skills-modal-skills">
        <span className="skills-modal-section-label">SKILL COLLECTION</span>
        <div className="skills-map-modal-tags">
          {selectedSkill.skills.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </div>

      {/* 相關實踐 */}
      <div className="skills-map-modal-experience">
        <span>相關實踐 / FIELD EXPERIENCE</span>
        <p>{selectedSkill.experience}</p>
      </div>

      {/* 關閉按鈕 */}
      <button
        type="button"
        className="skills-map-modal-close"
        onClick={() => setSelectedSkill(null)}
        aria-label="關閉介紹"
      >
        ×
      </button>

      <div className="skills-modal-footer">
        <span>END OF RECORD</span>
        <span>✦ ───────── ✦</span>
      </div>
    </div>
  </div>
)}

    </main>
  );
}

export default Skills;
