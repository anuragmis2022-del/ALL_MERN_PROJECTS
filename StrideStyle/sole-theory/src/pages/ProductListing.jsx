
import { useState } from "react";
import { Search } from "lucide-react";

import products from "../data/products";
import ProductCard from "../components/ProductCard";

function ProductListing() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");

  // Filter products based on search and category
  let filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.brand.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  // Sort products by selected option
  if (sort === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  if (sort === "discount") {
    filteredProducts.sort((a, b) => {
      const discountA = (a.mrp - a.price) / a.mrp;
      const discountB = (b.mrp - b.price) / b.mrp;

      return discountB - discountA;
    });
  }

  return (
    <main className="listing-page">

      {/* Premium Hero Section */}
      <section className="hero hero-premium">

        <div className="hero-content">

          <p className="eyebrow">
            <span className="hero-line"></span>
            THE NEW GENERATION OF FOOTWEAR
          </p>

          <h1>
            FIND YOUR
            <br />
            <span>OWN PACE.</span>
          </h1>

          <p className="hero-description">
            Sneakers that speak before you do.
            Discover your next everyday favourite.
          </p>

          <a href="#products" className="hero-button">
            EXPLORE COLLECTION
            <span>↗</span>
          </a>

        </div>

        <div className="hero-side-text">
          <span className="hero-est">EST. 2026</span>

          <span className="hero-side-divider"></span>

          <span className="hero-walk">
            WALK
            <br />
            DIFFERENT.
          </span>

          <span className="hero-decoration">ST.</span>
        </div>

        <div className="hero-bottom-label">
          SOLE THEORY <span>—</span> MADE TO MOVE
        </div>

      </section>

      {/* Products Collection */}
      <section className="products-section" id="products">

        <div className="section-heading">

          <div>
            <p className="eyebrow">CURATED FOR YOU</p>

            <h2>THE COLLECTION.</h2>

            <p>{filteredProducts.length} PRODUCTS</p>
          </div>

        </div>

        {/* Search and Filter Toolbar */}
        <div className="filter-toolbar">

          <div className="search-box">

            <Search size={18} />

            <input
              type="text"
              placeholder="Search sneakers..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search sneakers"
            />

          </div>

          <div className="filter-options">

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              aria-label="Filter by category"
            >
              <option value="All">All Categories</option>
              <option value="Running">Running</option>
              <option value="Casual">Casual</option>
              <option value="Lifestyle">Lifestyle</option>
            </select>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              aria-label="Sort products"
            >
              <option value="featured">Featured</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="discount">Highest Discount</option>
            </select>

          </div>

        </div>

        {/* Product Grid */}
        <div className="product-grid">

          {filteredProducts.length > 0 ? (

            filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))

          ) : (

            <div className="empty-search">

              <h3>No sneakers found.</h3>

              <p>Try another search or category.</p>

              <button
                onClick={() => {
                  setSearch("");
                  setCategory("All");
                  setSort("featured");
                }}
              >
                CLEAR FILTERS
              </button>

            </div>

          )}

        </div>

      </section>

    </main>
  );
}

export default ProductListing;
