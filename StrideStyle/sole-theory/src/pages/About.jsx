
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

function About() {
  return (
    <main className="about-page">

      <section className="about-hero">
        <span className="about-eyebrow">
          THE STORY BEHIND SOLE THEORY
        </span>

        <h1>
          MORE THAN
          <br />
          <span>JUST SNEAKERS.</span>
        </h1>

        <div className="about-hero-bottom">
          <p>
            We believe the right pair does more than complete
            your outfit. It expresses who you are and where
            you're going.
          </p>

          <span className="about-edition">
            EST. 2026
            <br />
            BUILT TO MOVE.
          </span>
        </div>
      </section>

      <section className="about-story">
        <div className="about-story-label">
          <span>01 / OUR PHILOSOPHY</span>
        </div>

        <div className="about-story-content">
          <h2>
            EVERY STEP
            <br />
            HAS A <span>STORY.</span>
          </h2>

          <p>
            SOLE THEORY was created around one simple idea:
            footwear is more than something you wear.
            It's a part of your identity, your everyday
            experiences, and your personal style.
          </p>

          <p>
            From everyday essentials to performance-driven
            sneakers, we bring together styles that help
            you move comfortably and confidently.
          </p>
        </div>
      </section>

      <section className="about-values">
        <div className="about-values-heading">
          <span className="about-eyebrow">
            WHAT DEFINES US
          </span>
          <h2>OUR WAY OF <span>THINKING.</span></h2>
        </div>

        <div className="about-value-grid">
          <article className="about-value">
            <span>01</span>
            <h3>COMFORT FIRST.</h3>
            <p>
              Because great style should feel as good
              as it looks.
            </p>
          </article>

          <article className="about-value">
            <span>02</span>
            <h3>EVERYDAY STYLE.</h3>
            <p>
              Versatile sneakers for different moods,
              moments, and journeys.
            </p>
          </article>

          <article className="about-value">
            <span>03</span>
            <h3>MOVE YOUR WAY.</h3>
            <p>
              Your style is personal. Your journey
              should be too.
            </p>
          </article>
        </div>
      </section>

      <section className="about-cta">
        <div>
          <span className="about-eyebrow">
            FIND YOUR NEXT FAVOURITE
          </span>

          <h2>
            YOUR JOURNEY.
            <br />
            <span>YOUR SOLE THEORY.</span>
          </h2>
        </div>

        <Link to="/" className="about-cta-link">
          EXPLORE SNEAKERS
          <ArrowUpRight size={18} />
        </Link>
      </section>

    </main>
  );
}

export default About;



