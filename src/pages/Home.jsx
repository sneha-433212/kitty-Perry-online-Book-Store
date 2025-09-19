import React, { useEffect } from "react";
import { Categories, mockData } from "../assets/mockData";
import HeroImage from "../assets/images/Online gallery-bro.png";
import InfoSection from "../components/InfoSection";
import CategorySection from "../components/CategorySection";
import { setProducts } from "../redux/productSlice";
import { useDispatch, useSelector } from "react-redux";
import ProductCard from "../components/ProductCard";
import Homeshop from "./StatsAndTestimonials";
import { useNavigate } from "react-router-dom";
import "./Homepage.css"; 

const Home = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const products = useSelector((state) => state.product);

  useEffect(() => {
    dispatch(setProducts(mockData));
  }, [dispatch]);

  
  const onCategoryClick = (category) => {
    
    const q = encodeURIComponent(category);
    navigate(`/shop?category=${q}`);
  };

  return (
    <div>
      <div className="bg-white mt-2">
        
        <section className="relative w-full overflow-hidden hero-section" aria-label="Hero">
         
          <div
            className="absolute inset-0 bg-center bg-cover hero-bg-image"
            style={{ backgroundImage: `url(${HeroImage})` }}
          />

         
          <div className="absolute inset-0 hero-overlay" />

          
          <div className="relative z-10 max-w-screen-xl mx-auto px-6 md:px-12 h-full flex flex-col items-center justify-center text-center">
            
            <h1 className="hero-title font-serif">Online  Bookstore</h1>

            
            <div className="mt-5">
              <span className="hero-mint">
                HELLO!! From Ketty Perry 
              </span>
            </div>

            <p className="hero-subtitle mt-3">Hurry up 50% Of is running</p>

            <div className="mt-6 category-row">
              {Categories.slice(0, 8).map((c, i) => (
                <button
                  key={i}
                  className="category-pill"
                  onClick={() => onCategoryClick(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

        
          <div className="bottom-cta z-20">
            <div className="millions-text">
              MILLIONS + <br /> PRODUCTS
            </div>

            <button onClick={() => navigate("/shop")} className="shop-now-cta">
              Shop Now
            </button>
          </div>
        </section>
       

        
        <InfoSection />
        <CategorySection />

    
        <div className="container mx-auto py-12">
          <h2 className="text-2xl font-bold mb-6 text-center">
            Top Book Recommendations
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 cursor-pointer">
            {products?.products?.slice(0, 5).map((product, index) => (
              <ProductCard key={product.id || index} product={product} />
            ))}
          </div>
        </div>
      </div>

     
      <Homeshop />
    </div>
  );
};

export default Home;
