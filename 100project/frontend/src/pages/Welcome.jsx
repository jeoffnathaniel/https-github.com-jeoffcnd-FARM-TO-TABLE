import Header from "../components/Header";
import Footer from "../components/Footer";
import FeaturedProduct from "../components/FeaturedProduct";
import "../css/Welcome.css";
import ReviewCard from "../components/ReviewCard";
import { useNavigate } from "react-router-dom";
import React, { useEffect, useState } from 'react';
import axios from "axios";

const fakeBrands = [
  { name: "FreshCo", logo: "https://img.icons8.com/color/48/000000/organic-food.png" },
  { name: "AgriBest", logo: "https://img.icons8.com/color/48/000000/vegetarian-food-symbol.png" },
  { name: "GreenLeaf", logo: "https://img.icons8.com/color/48/000000/leaf.png" },
  { name: "Farmers' Choice", logo: "https://img.icons8.com/color/48/000000/tractor.png" },
  { name: "Sunrise Foods", logo: "https://img.icons8.com/color/48/000000/sunrise.png" },
  { name: "AgroTrust", logo: "https://img.icons8.com/color/48/000000/checked-2--v1.png" },
  { name: "BioCert", logo: "https://img.icons8.com/color/48/000000/certificate.png" },
  { name: "EcoMark", logo: "https://img.icons8.com/color/48/000000/plant-under-sun.png" },
];

const Welcome = ({ userEmail }) => {
  const navigate = useNavigate();
  const [firstName, setFirstName] = useState("");
  const [typedText, setTypedText] = useState("");
  const fullText = `Welcome to Farm to Table, ${firstName}!`;

  useEffect(() => {
    axios.get(`http://localhost:3000/api/users/getUser?email=${userEmail}`, {
    headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
    }
    })
    .then(res => setFirstName(res.data.firstName))
      .catch(err => console.error(err));
  }, [userEmail, navigate]);

  // Typing animation effect
  useEffect(() => {
    setTypedText("");
    let i = 0;
    const interval = setInterval(() => {
      setTypedText(fullText.slice(0, i + 1));
      i++;
      if (i === fullText.length) clearInterval(interval);
    }, 70);
    return () => clearInterval(interval);
  }, [fullText]);

    return (
        <div>
            <Header />

            {/* Hero Section */}
            <div className="hero-section-bg">
                <div className="hero-content">
                    <h1 className="welcome-title typing-effect">{typedText}<span className="typing-cursor">|</span></h1>
                    <p className="welcome-desc">Discover the best farm products directly from our fields</p>
                    <button className="welcome-button" onClick={() => navigate('/products')}>Shop Now</button>
                </div>

                {/* New Products Section - 1 */}
                <h2 className="products-title">NEW PRODUCTS</h2>
                <div className="featured-container">
                    <FeaturedProduct image="https://images.ctfassets.net/0dkgxhks0leg/RKiZ605RAV8kjDQnxFCWP/b03b8729817c90b29b88d536bfd37ac5/9-Unusual-Uses-For-Potatoes.jpg" name="Potatoes" price="70" />
                    <FeaturedProduct image="https://songfish.com.sg/wp-content/uploads/2021/10/Whole-Chicken.jpg" name="Whole chicken" price="180" />
                    <FeaturedProduct image="https://nutritionsource.hsph.harvard.edu/wp-content/uploads/2018/08/bananas-1354785_1920.jpg" name="Bananas" price="49.97" />
                    <FeaturedProduct image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgKlFdgdoXGv5yfvHNHWsynYJLBp9py3R-0A&s" name="Quail eggs" price="40" />
                </div>
            </div>

            {/* Brand Carousel */}
            <div className="brand-carousel-section">
              <div className="brand-carousel-title">ACCREDITED BY & TRUSTED BRANDS</div>
              <div className="brand-carousel">
                {fakeBrands.concat(fakeBrands).concat(fakeBrands).map((brand, idx) => (
                  <div className="brand-carousel-item" key={idx}>
                    <img src={brand.logo} alt={brand.name} />
                    <span>{brand.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Customer Reviews */}
            <div className="customer-reviews-section">
                <h2 className="customer-reviews-title">CUSTOMER REVIEWS</h2>
                <div className="reviews-row">
                    <ReviewCard name="Mary Doe" review="Great Products, Great Service! 🥬" rating={5} avatar="https://untitledui.com/images/avatars/transparent/rene-wells" />
                    <ReviewCard name="Jacob Smith" review="Fresh and Delicious products! 😊" rating={5} avatar="https://images.unsplash.com/photo-1633332755192-727a05c4013d?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8YXZhdGFyfGVufDB8fDB8fHww" />
                    <ReviewCard name="Jane Parker" review="Healthy options and organic 🥦" rating={5} avatar="https://lumiere-a.akamaihd.net/v1/images/joy_nguyen_1920x1080_c4af64e8.jpeg?region=401,0,1081,1081&width=480" />
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default Welcome;
