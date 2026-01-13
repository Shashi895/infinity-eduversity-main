import React from "react";
import styles from "./HeroSection.module.css";
import { useRouter } from "next/router";
import Link from "next/link";
import CustomSlick from "../common/CustomSlick";
import { carouselData, carouselDataMobile } from "./constants";

const HeroSectionSlide = ({ data }) => {
  const router = useRouter();

  const handleGetStartedBtnClick = () => {
    router.push("/colleges");
  };

  return (
    <div className={styles.heroSlide}>
      <img src={data?.image} alt="" className={styles.backgroundImage} />
      <div className={styles.overlay} onClick={handleGetStartedBtnClick}>
        {/* <div
          className={`${styles.heroContainer} d-flex flex-column align-items-center justify-content-center text-center`}
        >
          <div className={styles.title}>{data?.title}</div>
          <div className={styles.subtitle}>{data?.subtitle}</div>
          <div
            className={`${styles.heroButtonsContainer}  d-flex align-items-center justify-content-center`}
          >
            <button
              className={`${styles.primaryButton} btn d-flex align-items-center justify-content-center`}
              onClick={handleGetStartedBtnClick}
            >
              Get started <i className="fa fa-arrow-right" />
            </button>
            <Link
              href="https://drive.google.com/file/d/1F5ifIrmdH3DVlzzgDezaNuEI8X95qkE-/view"
              target="_blank"
              className={`${styles.secondaryButton} btn`}
            >
              Download brochure
            </Link>
          </div>
        </div> */}
      </div>
    </div>
  );
};

const HeroSection = ({ data }) => {
  return (
    <div className={styles.slidesContainer}>
      <CustomSlick
        slickWrapperClassName={`${styles.slickWrapper} ${styles.desktop}`}
      >
        {carouselData?.map((item, index) => (
          <HeroSectionSlide key={`hero-slide-${index}`} data={item} />
        ))}
      </CustomSlick>
      <CustomSlick
        slickWrapperClassName={`${styles.slickWrapper} ${styles.mobile}`}
      >
        {carouselDataMobile?.map((item, index) => (
          <HeroSectionSlide key={`hero-slide-${index}`} data={item} />
        ))}
      </CustomSlick>
    </div>
  );
};

export default HeroSection;
