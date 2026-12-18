
import { Link } from "react-router-dom";
import { ArrowUpRight, MoveRight } from "lucide-react";

const collections = [
  {
    number: "01",
    name: "RUNNING",
    description: "Comfort and performance for every mile.",
    detail: "BUILT TO GO FURTHER",
    category: "Running",
  },
  {
    number: "02",
    name: "CASUAL",
    description: "Everyday sneakers made for everyday life.",
    detail: "YOUR EVERYDAY ESSENTIAL",
    category: "Casual",
  },
  {
    number: "03",
    name: "LIFESTYLE",
    description: "Make a statement with every step.",
    detail: "STYLE THAT SPEAKS",
    category: "Lifestyle",
  },
];

function Collections() {
  return (
    <main className="collections-page">
      <section className="collections-hero">
        <p className="collections-eyebrow">
          EXPLORE THE SOLE THEORY EDIT
        </p>

        <h1>
          FIND YOUR
          <br />
          <span>COLLECTION.</span>
        </h1>

        <div className="collections-hero-bottom">
          <p>
            Different styles. Different journeys.
            <br />
            One place to find your perfect pair.
          </p>

          <span className="hero-side-note">
            EST. 2026
            <br />
            MADE TO MOVE.
          </span>
        </div>
      </section>

      <section className="collections-list-section">
        <div className="collections-section-heading">
          <div>
            <p className="collections-eyebrow">
              CURATED FOR EVERY MOMENT
            </p>
            <h2>
              SHOP BY <span>STYLE.</span>
            </h2>
          </div>

          <span className="collection-count">03 COLLECTIONS</span>
        </div>

        <div className="collection-list">
          {collections.map((collection) => (
            <Link
              to={`/?category=${collection.category}`}
              className="collection-row"
              key={collection.number}
            >
              <span className="collection-number">
                {collection.number}
              </span>

              <div className="collection-main">
                <span className="collection-detail">
                  {collection.detail}
                </span>
                <h3>{collection.name}</h3>
                <p>{collection.description}</p>
              </div>

              <span className="collection-arrow">
                <ArrowUpRight size={25} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="collections-cta">
        <div>
          <p className="collections-eyebrow">
            YOUR STYLE. YOUR STORY.
          </p>
          <h2>
            MADE FOR THE WAY
            <br />
            <span>YOU MOVE.</span>
          </h2>
        </div>

        <Link to="/" className="collections-cta-link">
          EXPLORE ALL SNEAKERS
          <MoveRight size={19} />
        </Link>
      </section>
    </main>
  );
}

export default Collections;
