import './HomeBanner.css';

const HomeBanner = () => {
  return (
    <section className="home-banner container">
      <div className="home-banner-wrapper">
        <h1>
          Predict Risk. Automate Collections. Accelerate Cash Flow.
        </h1>

        <p>
          OBTA gives finance teams the tools to control receivables with confidence, accuracy, and AI-powered insight.
        </p>

        <div className="banner-btns">
          <button className="btn hover-btn"><span>Book a Demo</span></button>
          <button className="btn hover-btn"><span>Talk to Our Team</span></button>
        </div>

        <div className="img-wrapper">
          <img src="/assets/images/home/banner.jpg" alt="banner" />
        </div>
      </div>
    </section>
  )
}

export default HomeBanner
