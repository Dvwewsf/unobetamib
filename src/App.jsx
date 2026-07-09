import Aurora from './components/Aurora.jsx';
import BlurText from './components/BlurText.jsx';
import GradualBlur from './components/GradualBlur.jsx';
import DownloadButton from './components/DownloadButton.jsx';
import TelegramButton from './components/TelegramButton.jsx';

const FEATURES = [
  {
    name: 'KILLAURA',
    desc: 'Автоатака по врагам в радиусе. Настраиваемый угол, скорость и цели — бьёт быстрее, чем ты успеваешь моргнуть.'
  },
  {
    name: 'ОБХОД АНТИЧИТОВ',
    descNode: (
      <>
        Работает там, где другие клиенты банятся. Проверенные байпасы для{' '}
        <span className="accent">FunTime</span>, <span className="accent">RiliWorld</span> и{' '}
        <span className="accent">HolyWorld</span>.
      </>
    )
  }
];

export default function App() {
  return (
    <div className="page">
      <header className="header">
        <div className="brand">
          UNO<span className="dot"> BETA</span>
        </div>
        <div className="tagline">MINECRAFT UTILITY CLIENT</div>
        <div className="brand" style={{ visibility: 'hidden' }}>
          UNO BETA
        </div>
      </header>

      {/* ---------- HERO ---------- */}
      <section className="hero">
        <div className="hero__aurora">
          <Aurora colorStops={['#fc1c46', '#7a0a1d', '#fc1c46']} amplitude={1.0} blend={0.5} speed={0.8} />
        </div>

        <div className="hero__content">
          <BlurText
            text="UNO BETA"
            animateBy="letters"
            direction="top"
            delay={80}
            stepDuration={0.4}
            className="hero__title"
          />
          <BlurText
            text="САМЫЙ ЛУЧШИЙ MINECRAFT КЛИЕНТ"
            animateBy="words"
            direction="bottom"
            delay={120}
            className="hero__subtitle"
          />
          <div className="hero__cta" style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap', zIndex: 5 }}>
            <DownloadButton href="#" label="СКАЧАТЬ" />
            <TelegramButton href="#" label="TELEGRAM" />
          </div>
        </div>

        <a className="hero__scroll" href="#features">
          <span>ЛИСТАЙ ВНИЗ</span>
          <span className="arrow">↓</span>
        </a>

        <GradualBlur target="parent" position="bottom" height="8rem" strength={2.5} divCount={6} curve="ease-out" />
      </section>

      {/* ---------- FEATURES ---------- */}
      <section className="section features" id="features">
        <GradualBlur target="parent" position="top" height="6rem" strength={2} divCount={5} curve="ease-out" />

        <div className="features__eyebrow">ЧТО УМЕЕТ КЛИЕНТ</div>
        <BlurText
          text="ВОЗМОЖНОСТИ"
          animateBy="letters"
          direction="top"
          delay={60}
          className="features__heading"
        />

        <div className="feature-list">
          {FEATURES.map((f, i) => (
            <div className="feature-row" key={f.name}>
              <div className="feature-row__index">0{i + 1}</div>
              <div className="feature-row__body">
                <BlurText
                  text={f.name}
                  animateBy="letters"
                  direction="top"
                  delay={40}
                  className="feature-row__name"
                />
                <p className="feature-row__desc">{f.descNode ?? f.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <GradualBlur target="parent" position="bottom" height="6rem" strength={2} divCount={5} curve="ease-out" />
      </section>

      <footer className="footer">
        <span>© 2026 UNO BETA</span>
        <span>NOT AFFILIATED WITH MOJANG</span>
      </footer>
    </div>
  );
}
