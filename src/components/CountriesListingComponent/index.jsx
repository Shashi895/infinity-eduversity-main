import React from "react";
import styles from "./CountriesListingComponent.module.css";
import Link from "next/link";

const CountriesListingComponent = ({ countriesList }) => {
  return (
    <>
      <section className={`${styles.sectionHeader} pt-130 pb-30`}>
        <div className="container-xl text-center">
          <h4>Top Countries</h4>
        </div>
      </section>
      <div className="container-xl pb-4">
        <section className={`${styles.countriesWrapper} pb-5 row gap-4`}>
          {countriesList?.map((item, index) => (
            <div
              className="col-lg-4 col-md-6 col-12 p-3"
              key={`countries-item-${index}`}
            >
              <div
                className={`wow fadeInUp delay-0-2s card ${styles.countriesCard} py-4 px-0`}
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
                      Explore more <i className="fas fa-arrow-right" />
                    </a>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </section>
      </div>
    </>
  );
};

export default CountriesListingComponent;
