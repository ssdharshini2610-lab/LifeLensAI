
function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="hero-badge">
          ✨ YOUR PERSONAL AI COMPANION
        </span>

        <h1>
          Design Your Day.
          <br />
          <span>Transform Your Life.</span>
        </h1>

        <p>
          Meet LifeLens AI — your intelligent everyday companion.
          Organize your goals, build powerful habits, manage your
          projects and discover a smarter version of yourself.
        </p>

        <div className="hero-buttons">
          <button
            onClick={() =>
              document.getElementById('features')?.scrollIntoView({
                behavior: 'smooth',
              })
            }
          >
            Explore LifeLens AI →
          </button>

          <button
            className="hero-secondary"
            onClick={() =>
              document.querySelector('.assistant')?.scrollIntoView({
                behavior: 'smooth',
              })
            }
          >
            ✨ Try AI Assistant
          </button>
        </div>

        <div className="hero-highlights">
          <div>
            <strong>🧠</strong>
            <span>AI Powered</span>
          </div>
          <div>
            <strong>🎯</strong>
            <span>Goal Focused</span>
          </div>
          <div>
            <strong>🌱</strong>
            <span>Better Habits</span>
          </div>
        </div>
      </div>

      <div className="hero-visual">
        <div className="hero-orbit orbit-one"></div>
        <div className="hero-orbit orbit-two"></div>

        <div className="hero-glass-card">
          <div className="hero-card-icon">✦</div>
          <h2>Hello, Future You!</h2>
          <p>Your journey to a better everyday starts here.</p>

          <div className="hero-mini-card">
            <span>📅</span>
            <div>
              <strong>Plan Your Day</strong>
              <small>Make every moment count</small>
            </div>
          </div>

          <div className="hero-mini-card">
            <span>🚀</span>
            <div>
              <strong>Reach Your Goals</strong>
              <small>One step at a time</small>
            </div>
          </div>

          <div className="hero-mini-card">
            <span>💜</span>
            <div>
              <strong>Grow Every Day</strong>
              <small>Build your best self</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
