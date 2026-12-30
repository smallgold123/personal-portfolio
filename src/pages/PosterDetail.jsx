import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../styles/pages.css";

function PosterDetail() {
const [selectedPoster, setSelectedPoster] = useState(null);
const [activeIndex, setActiveIndex] = useState(0);
const [isDragging, setIsDragging] = useState(false);
const [dragStartX, setDragStartX] = useState(null);
const [dragOffset, setDragOffset] = useState(0);

  const posters = [
    "/images/design/poster-01.jpg",
    "/images/design/poster-02.jpg",
    "/images/design/poster-03.jpg",
    "/images/design/poster-04.jpg",
    "/images/design/poster-05.jpg",
    "/images/design/poster-06.jpg",
  ];

  // ESC 關閉、左右方向鍵切換海報
  useEffect(() => {
    function handleKeyDown(event) {
      if (!selectedPoster) return;

      if (event.key === "Escape") {
        setSelectedPoster(null);
      }

      if (event.key === "ArrowRight") {
        setSelectedPoster((current) => {
          const index = posters.indexOf(current);
          return posters[(index + 1) % posters.length];
        });
      }

      if (event.key === "ArrowLeft") {
        setSelectedPoster((current) => {
          const index = posters.indexOf(current);
          return posters[
            (index - 1 + posters.length) % posters.length
          ];
        });
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedPoster]);

  return (
    <main className="poster-detail-page">

    {/* 頁面封面 */}
<section className="poster-editorial-cover">
  <div className="poster-cover-content">
    <Link to="/portfolio" className="editorial-back">
      ← 返回作品集
    </Link>

    <p className="editorial-label">自由接案・平面設計</p>

    <h1>
      以視覺為筆，<br />
      描繪民俗文化的樣貌。
    </h1>

    <p className="poster-cover-description">
      從傳統民俗與地方活動出發，透過主題發想、視覺編排與平面設計，
      將文化特色轉化為具有辨識度的視覺作品，讓活動訊息與文化故事
      以不同形式被看見。
    </p>

    <div className="poster-cover-meta">
      <span>平面設計</span>
      <span>活動視覺</span>
      <span>民俗文化</span>
    </div>
  </div>

  <div className="poster-cover-index">
    <span>SELECTED WORKS</span>
    <strong>01 — 06</strong>
  </div>
</section>


{/* 設計理念 */}
<section className="poster-concept-section">
  <div className="poster-concept-header">
    <p className="editorial-label">設計理念 / 01</p>
    <h2>
      讓文化成為靈感，讓設計留下印象。
    </h2>
    <p className="poster-concept-description">
      從民俗文化的歷史、信仰與地方特色出發，
      由我親自發想與製作，將文化元素轉化為具有特色的視覺作品。
    </p>
  </div>

  {/* 三個圓形視覺節點 */}
  <div className="poster-concept-flow">
    <div className="poster-concept-node">
      <span className="poster-concept-number">01</span>
      <div className="poster-concept-circle circle-culture">
        <span>文</span>
      </div>
      <h3>文化意象</h3>
      <p>探索活動主題<br />與文化背景</p>
    </div>

    <div className="poster-concept-connector">
      <span></span>
      <span></span>
      <span></span>
    </div>

    <div className="poster-concept-node">
      <span className="poster-concept-number">02</span>
      <div className="poster-concept-circle circle-idea">
        <span>創</span>
      </div>
      <h3>設計構思</h3>
      <p>發想色彩、圖像<br />與文字編排</p>
    </div>

    <div className="poster-concept-connector">
      <span></span>
      <span></span>
      <span></span>
    </div>

    <div className="poster-concept-node">
      <span className="poster-concept-number">03</span>
      <div className="poster-concept-circle circle-visual">
        <span>視</span>
      </div>
      <h3>視覺呈現</h3>
      <p>整合視覺元素<br />完成海報創作</p>
    </div>
  </div>

  {/* 四個設計步驟 */}
  <div className="poster-concept-details">
    <div className="poster-concept-detail">
      <span>01</span>
      <h3>文化觀察</h3>
      <p>從活動特色與文化脈絡中尋找創作靈感。</p>
    </div>

    <div className="poster-concept-detail">
      <span>02</span>
      <h3>主題發想</h3>
      <p>依據活動內容構思整體視覺方向。</p>
    </div>

    <div className="poster-concept-detail">
      <span>03</span>
      <h3>視覺編排</h3>
      <p>親自進行色彩配置、圖像選擇與版面設計。</p>
    </div>

    <div className="poster-concept-detail">
      <span>04</span>
      <h3>作品完成</h3>
      <p>整合設計元素，呈現活動特色與文化意象。</p>
    </div>
  </div>
</section>



      {/* 作品展示 */}
<section className="poster-editorial-gallery">
  <div className="poster-gallery-heading">
    <div>
      <p className="editorial-label">作品展示 / 02</p>
      <h2>民俗文化與活動海報</h2>
    </div>
    <p>
      親自發想並設計六件民俗文化與活動海報作品，從主題構思、色彩搭配到視覺編排皆參與製作，透過不同的設計風格呈現各項活動特色與文化意象。
    </p>
  </div>

  <div
    className={`poster-carousel ${isDragging ? "is-dragging" : ""}`}
    onPointerDown={(event) => {
      setIsDragging(true);
      setDragStartX(event.clientX);
      setDragOffset(0);
    }}
    onPointerMove={(event) => {
      if (!isDragging || dragStartX === null) return;
      setDragOffset(event.clientX - dragStartX);
    }}
    onPointerUp={() => {
      if (!isDragging || dragStartX === null) return;

      const steps = Math.round(-dragOffset / 280);

      if (Math.abs(dragOffset) > 50) {
        const direction =
          steps === 0 ? (dragOffset < 0 ? 1 : -1) : steps;

        setActiveIndex(
          (current) =>
            (current + direction + posters.length * 2) % posters.length
        );
      }

      setIsDragging(false);
      setDragStartX(null);
      setDragOffset(0);
    }}
    onPointerCancel={() => {
      setIsDragging(false);
      setDragStartX(null);
      setDragOffset(0);
    }}
  >
    <div className="poster-carousel-stage">
      {posters.map((poster, index) => {
        let offset = index - activeIndex;

        if (offset > posters.length / 2) {
          offset -= posters.length;
        }

        if (offset < -posters.length / 2) {
          offset += posters.length;
        }

        offset += dragOffset / 280;

        const distance = Math.abs(offset);
        const scale = Math.max(0.55, 1 - distance * 0.2);
        const opacity = Math.max(0.08, 1 - distance * 0.48);
        const rotateY = offset * -32;
        const translateX = offset * 250;

        return (
          <div
            key={poster}
            className={`poster-coverflow-card ${
              index === activeIndex ? "is-active" : ""
            }`}
            style={{
              transform: `
                translate(-50%, -50%)
                translateX(${translateX}px)
                scale(${scale})
                rotateY(${rotateY}deg)
              `,
              opacity,
              zIndex: 20 - Math.round(distance * 3),
            }}
            onClick={() => {
  if (distance < 0.3) {
    setSelectedPoster(poster);
  }
}}
          >
            <img
              src={poster}
              alt={`民俗文化活動海報設計作品 ${index + 1}`}
              draggable="false"
            />
            

          </div>
        );
      })}
    </div>
  </div>

  <div className="poster-carousel-controls">
    <button
      type="button"
      onClick={() =>
        setActiveIndex(
          (current) => (current - 1 + posters.length) % posters.length
        )
      }
      aria-label="上一張作品"
    >
      ←
    </button>

    <span>
      {String(activeIndex + 1).padStart(2, "0")}
      <span className="poster-carousel-divider"> / </span>
      {String(posters.length).padStart(2, "0")}
    </span>

    <button
      type="button"
      onClick={() =>
        setActiveIndex((current) => (current + 1) % posters.length)
      }
      aria-label="下一張作品"
    >
      →
    </button>
  </div>

  <p className="poster-gallery-note">
    左右拖曳，探索更多設計作品
  </p>
</section>


     

      {/* 頁尾 */}
      <section className="editorial-ending">
        <p className="editorial-label">THANK YOU FOR VIEWING</p>
        <h2>
          讓每一份創作，<br />
          都成為文化的另一種表達。
        </h2>

        <Link to="/portfolio" className="editorial-ending-link">
          返回作品集 <span>→</span>
        </Link>
      </section>

      {/* 海報放大檢視 */}
      {selectedPoster && (
        <div
          className="poster-lightbox"
          onClick={() => setSelectedPoster(null)}
        >
          <button
            type="button"
            className="poster-lightbox-close"
            onClick={() => setSelectedPoster(null)}
            aria-label="關閉海報"
          >
            ×
          </button>

          <button
            type="button"
            className="poster-lightbox-arrow poster-lightbox-prev"
            onClick={(event) => {
              event.stopPropagation();
              const index = posters.indexOf(selectedPoster);
              setSelectedPoster(
                posters[(index - 1 + posters.length) % posters.length]
              );
            }}
            aria-label="上一張海報"
          >
            <span className="poster-arrow-icon poster-arrow-left"></span>
          </button>

          <img
            src={selectedPoster}
            alt="海報放大檢視"
            onClick={(event) => event.stopPropagation()}
          />

          <button
            type="button"
            className="poster-lightbox-arrow poster-lightbox-next"
            onClick={(event) => {
              event.stopPropagation();
              const index = posters.indexOf(selectedPoster);
              setSelectedPoster(
                posters[(index + 1) % posters.length]
              );
            }}
            aria-label="下一張海報"
          >
            <span className="poster-arrow-icon poster-arrow-right"></span>
          </button>

          <div className="poster-lightbox-top">
            <p className="poster-lightbox-counter">
              {String(posters.indexOf(selectedPoster) + 1).padStart(2, "0")}
              {" / "}
              {String(posters.length).padStart(2, "0")}
            </p>

            <p className="poster-lightbox-hint">
              使用鍵盤 ← → 或點擊箭頭切換作品
            </p>
          </div>
        </div>
      )}
    </main>
  );
}

export default PosterDetail;
