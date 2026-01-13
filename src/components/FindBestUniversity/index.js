import Slider from "react-slick";
import { findBestUniversitySlider } from "../../sliderProps";
import styles from "./FindBestUniversity.module.css";
import Link from "next/link";
import CustomSlick from "../common/CustomSlick";

const FindBestUniversityGlobally = ({ countriesList }) => {
  return (
    <section className="coach-section rel z-1 py-4 bg-lighter">
      <div className="container my-4">
        <div className="section-title text-center mb-40">
          <h2>
            Find best university <br /> globally
          </h2>
        </div>

        <div className={`event-wrap ${styles.countriesWrapper}`}>
          <CustomSlick overrideConfiguration={findBestUniversitySlider}>
            {countriesList?.map((item, index) => (
              <div
                className={`wow fadeInUp delay-0-2s ${styles.countriesCard}`}
                key={`countries-item-${index}`}
              >
                <div className="image">
                  <img src={item?.image} alt="Event" />
                </div>
                <div className="content mt-3 text-center">
                  <h4 className="mb-0">
                    MBBS in <br /> {item?.name}
                  </h4>
                  <Link
                    href={`/countries/${item?.slug}`}
                    className={styles.exploreButton}
                  >
                    <a>
                      Explore colleges <i className="fas fa-arrow-right" />
                    </a>
                  </Link>
                </div>
              </div>
            ))}
          </CustomSlick>
        </div>
        <div className="hero-btn mt-30 wow fadeInUp delay-0-8s text-center mt-10">
          <Link href="/countries">
            <a className="theme-btn">
              View all countries <i className="fas fa-arrow-right" />
            </a>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FindBestUniversityGlobally;
