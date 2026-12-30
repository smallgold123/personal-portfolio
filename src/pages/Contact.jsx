
import "../styles/pages.css";

const contactItems = [
  {
    number: "01",
    title: "電子郵件",
    subtitle: "EMAIL",
    value: "jin385624@gmail.com",
    link: "",
    description: "工作機會、專案合作與相關洽詢",
  },
  {
    number: "02",
    title: "Instagram",
    subtitle: "SOCIAL MEDIA",
    value: "rhw._0909",
    link: "",
    description: "視覺作品、日常創作與活動紀錄",
  },
];

function Contact() {
  return (
    <main className="contact-page">
      <section className="contact-hero">
        <p className="contact-eyebrow">LET'S CONNECT / 2026</p>

        <h1>
          聯絡我
          <span>Contact</span>
        </h1>

        <p className="contact-intro">
          每一次交流，都可能成為新的開始。
          <br />
          如果你對我的作品或經歷感興趣，歡迎與我聯繫。
        </p>

        <div className="contact-hero-note">
          <span>OPEN TO OPPORTUNITIES</span>
          <span className="contact-status-dot"></span>
        </div>
      </section>

      <section className="contact-main">
        <div className="contact-heading">
          <span>GET IN TOUCH</span>
          <h2>保持聯繫</h2>
          <p>歡迎洽詢工作機會、設計委託與活動合作。</p>
        </div>

        <div className="contact-grid">
          {contactItems.map((item) => (
            <article className="contact-card" key={item.number}>
              <div className="contact-card-top">
                <span>{item.number}</span>
                <span>{item.subtitle}</span>
              </div>

              <h3>{item.title}</h3>
              <p className="contact-description">{item.description}</p>

              {item.link ? (
                <a href={item.link} target="_blank" rel="noreferrer">
                  {item.value} <span>↗</span>
                </a>
              ) : (
                <p className="contact-placeholder">{item.value}</p>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="contact-cooperation">
        <p>AREAS OF INTEREST</p>
        <h2>期待不同領域的交流與合作</h2>

        <div className="contact-tags">
          <span>視覺設計</span>
          <span>社群經營</span>
          <span>活動企劃</span>
          <span>數位內容</span>
          <span>文化創意</span>
        </div>
      </section>

    </main>
  );
}

export default Contact;

