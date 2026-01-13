"use client";

import React from "react";
import styles from "./styles.module.css";
import PageBanner from "../PageBanner";
import { FAQComponent } from "../../../pages/faqs";
import Link from "next/link";

const CountriesDetailsComponent = ({ countryData, colleges }) => {
  return (
    <div className={styles.container}>
      <PageBanner
        pageName={`MBBS in ${countryData.name}`}
        bannerImage={countryData?.coverImage}
      />
      <section className="blog-details-area py-4 my-4">
        <div className="container py-md-4">
          <div className="row">
            <div className="col-lg-8">
              <div className="blog-details-wrap">
                <div
                  className={styles.description}
                  dangerouslySetInnerHTML={{
                    __html: countryData?.description,
                  }}
                />
              </div>
            </div>
            <div className="col-lg-4">
              <div className="blog-sidebar">
                <section className="contact-form-area">
                  <form
                    onSubmit={(e) => e.preventDefault()}
                    id="contact-form"
                    className={`${styles.contactForm} contact-form`}
                    name="contact-form"
                    action="#"
                    method="post"
                  >
                    <h4 className="mb-4">Get Free Counselling</h4>
                    <div className="form-group">
                      <input
                        type="text"
                        id="full-name"
                        name="full-name"
                        className="form-control"
                        defaultValue=""
                        placeholder="Full Name"
                        required=""
                      />
                    </div>
                    <div className="form-group">
                      <input
                        type="email"
                        id="email-address"
                        name="email"
                        className="form-control"
                        defaultValue=""
                        placeholder="Email Address"
                        required=""
                      />
                    </div>
                    <div className="form-group">
                      <input
                        type="text"
                        id="phone"
                        name="phone"
                        className="form-control"
                        defaultValue=""
                        placeholder="Phone Number"
                        required=""
                      />
                    </div>
                    <div className="form-group text-center mb-0">
                      <button type="submit" className="theme-btn">
                        SUBMIT NOW
                      </button>
                    </div>
                  </form>
                </section>
              </div>
            </div>
          </div>
          {Array.isArray(colleges) && !!colleges?.length && (
            <div className="mt-4 pt-md-4">
              <h3 className="mb-3">Colleges in {countryData.name}</h3>
              <div className="row coach-active justify-content-start">
                {colleges?.map((collegeData, index) => (
                  <div
                    key={`college-card-${index}`}
                    className="col-lg-4 col-md-6 item marketing technology"
                  >
                    <div className="coach-item wow fadeInUp delay-0-2s">
                      <div className="coach-image">
                        <Link href="/course-grid">
                          <a className="category">{collegeData?.country}</a>
                        </Link>
                        <img
                          src={collegeData?.coverpic}
                          alt="Coach"
                          height="250px"
                        />
                      </div>
                      <div className="coach-content">
                        <h4>
                          <Link href={`/colleges/${collegeData?.slug}`}>
                            {collegeData?.fullName}
                          </Link>
                        </h4>
                        <p
                          dangerouslySetInnerHTML={{
                            __html: `${collegeData?.description}`,
                          }}
                          className={styles.collegeDescription}
                        ></p>
                        <div className="ratting-price">
                          <span className="label mb-0">
                            <i className="far fa-file-alt" />{" "}
                            {collegeData?.collegeType} University
                          </span>
                        </div>
                        <ul className="coach-footer">
                          <Link href={`/colleges/${collegeData?.slug}`}>
                            Read more
                          </Link>
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          <FAQComponent />
        </div>
      </section>
    </div>
  );
};

export default CountriesDetailsComponent;
