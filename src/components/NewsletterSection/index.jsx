import React from "react";
import styles from "./NewsletterSection.module.css";

const NewsletterSection = ({ onSubscribeButtonClick }) => {
  return (
    <section className="coach-section rel z-1 pb-md-4 bg-lighter">
      <div className="container">
        <div
          className={`${styles.newsletterSection} section-title text-center mb-40 d-flex align-items-center`}
        >
          <h3 className="mb-0">Subscribe For Regular Alerts</h3>
          <div className="hero-btn text-center">
            <button onClick={onSubscribeButtonClick} className="theme-btn">
              Subscribe now
            </button>
          </div>
          <img src="/assets/images/newsletter.svg" alt="About" />
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;
