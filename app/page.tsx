

export default function Home() {
  return (
    <>
      <header>
        <h1>架空株式会社</h1>
        <nav>
          <a href="#about">会社概要</a>
          <a href="#services">サービス</a>
          <a href="#contact">お問い合わせ</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <h2>私たちは未来のテクノロジーを創造します</h2>
          <p>架空株式会社は最新のITソリューションを提供しています。</p>
          <button>お問い合わせ</button>
        </section>

        <section id="about">
          <h2>会社概要</h2>
          <p>架空株式会社は、革新的な技術とアイデアで未来を切り開くIT企業です。</p>
        </section>

        <section id="services">
          <h2>サービス</h2>
          <ul>
            <li>Web開発</li>
            <li>モバイルアプリ開発</li>
            <li>AIソリューション</li>
          </ul>
        </section>

        <section id="contact">
          <h2>お問い合わせ</h2>
          <p>ご質問・ご相談は <a href="mailto:info@kaku-company.com">info@kaku-company.com</a> までご連絡ください。</p>
        </section>
      </main>

      <footer>
        <p>© 2025 架空株式会社. All rights reserved.</p>
      </footer>
    </>
  );
}
