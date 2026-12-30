
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Onboarding.css";

import onboarding1 from "../../assets/onboarding-1.jpg";
import onboarding2 from "../../assets/onboarding-2.jpg";
import onboarding3 from "../../assets/onboarding-3.jpg";

const slides = [
  {
    title: "Fresh Groceries",
    highlight: "Delivered Fast",
    description:
      "Get your daily essentials & fresh vegetables at your doorstep.",
    image: onboarding1,
  },
  {
    title: "Wide Range of",
    highlight: "Products",
    description:
      "From fresh vegetables to daily essentials, we have everything.",
    image: onboarding2,
  },
  {
    title: "Fast Delivery",
    highlight: "at Your Doorstep",
    description:
      "We deliver your order in 10–20 minutes.",
    image: onboarding3,
  },
];

function Onboarding() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      navigate("/login");
    }
  };

  const handleSkip = () => {
    navigate("/login");
  };

  const slide = slides[currentSlide];

  return (
    <div className="onboarding-page">
      <div className="onboarding-card">

        <div className="onboarding-content">

          <div className="onboarding-text">
            <h1>{slide.title}</h1>
            <h1 className="highlight">
              {slide.highlight}
            </h1>
            <p>{slide.description}</p>
          </div>

          <div className="onboarding-image">
            <img src={slide.image} alt={slide.title} />
          </div>

        </div>

        <div className="onboarding-bottom">

          <div className="onboarding-dots">
            {slides.map((item, index) => (
              <span
                key={index}
                className={
                  currentSlide === index
                    ? "dot active"
                    : "dot"
                }
              />
            ))}
          </div>

          <button
            className="onboarding-btn"
            onClick={handleNext}
          >
            Get Started
          </button>

          <button
            className="skip-text"
            onClick={handleSkip}
          >
            Skip
          </button>

        </div>

      </div>
    </div>
  );
}

export default Onboarding;
