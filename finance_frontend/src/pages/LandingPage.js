import "./LandingPage.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer"
import LandingImage from "../assets/LandingpageImage.jpeg";
import Card1Image from "../assets/CardImage1.jpg"
import Card2Image from "../assets/Card2Image.png"
import Card3Image from "../assets/Card3Image.jpg"
import { Link } from "react-router-dom";

function LandingPage() {

  return (
    <div>
      <Navbar />
      <section className="hero">
        <div className="hero-left">
          <h1>AI-Powered Credit Risk Intelligence</h1>
          <p>
            Track transactions, manage loans, and predict your credit score{" "}
            <br />
            using machine learning
          </p>
          <div className="hero-buttons">
            <Link to="/login">
              <button className="primary-btn">Get Started</button>
            </Link>
            <button className="secondary-btn">Learn more</button>
          </div>
          <div className="stats">
            <div>
              <h3>10K+</h3>
              <p>Active Users</p>
            </div>
            <div>
              <h3>98%</h3>
              <p>Accuarcy</p>
            </div>
            <div>
              <h3>24/7</h3>
              <p>Support</p>
            </div>
          </div>
        </div>
        <div className="hero-right">
          <img src={LandingImage} alt="dashboard" />
        </div>
      </section>


      
      <section className="card-section">
          <h2>Intelligent Financial Management</h2>
          <p className="subtext">
            Transform your financial journey with AI-powered tools designed to
            help you make smarter decisions.
          </p>
        <div className="card">
          <div className="card-info">
            <img src={Card1Image} alt="Stock Image" className="Card1"></img>
            <h3>Smart Credit Card Prediction</h3>
            <p>
              Leverage advanced machine learning algorithms to predict your
              credit score with 98% accuracy. Get real-time insights and
              personalized recommendations.
            </p>
          </div>
          <div className="card-info">
            <img src={Card2Image} alt="Wallet Image" className="Card2"></img>
            <h3>Smart Credit Card Prediction</h3>
            <p>
              Leverage advanced machine learning algorithms to predict your
              credit score with 98% accuracy. Get real-time insights and
              personalized recommendations.
            </p>
          </div>
          <div className="card-info">
            <img src={Card3Image} alt="AI Image" className="Card3"></img>
            <h3>Smart Credit Card Prediction</h3>
            <p>
              Leverage advanced machine learning algorithms to predict your
              credit score with 98% accuracy. Get real-time insights and
              personalized recommendations.
            </p>
          </div>
        </div>
      </section>
      <Footer/>
    </div>
  );
}

export default LandingPage;
