import Isotope from "isotope-layout";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import styles from "./card.module.css";

const Index1Isotope = ({ collegeList }) => {
  // Isotope
  const isotope = useRef();
  const [filterKey, setFilterKey] = useState("*");
  useEffect(() => {
    setTimeout(() => {
      isotope.current = new Isotope(".coach-active", {
        itemSelector: ".item",
        //    layoutMode: "fitRows",
        percentPosition: true,
        masonry: {
          columnWidth: ".item",
        },
        animationOptions: {
          duration: 750,
          easing: "linear",
          queue: false,
        },
      });
    }, 1000);
    //     return () => isotope.current.destroy();
  }, []);
  useEffect(() => {
    if (isotope.current) {
      filterKey === "*"
        ? isotope.current.arrange({ filter: `*` })
        : isotope.current.arrange({ filter: `.${filterKey}` });
    }
  }, [filterKey]);

  return (
    <section className="coach-section rel z-1 py-md-0 py-4 bg-lighter">
      <div className="container py-md-0 py-4">
        <div className="row justify-content-center">
          <div className="col-xl-6 col-lg-7 col-md-8">
            <div className="section-title text-center mb-40">
              <h2>
                Top Universities/ <br /> Colleges
              </h2>
            </div>
          </div>
        </div>
        {/* <ul className="coach-filter mb-35">
          <li
            data-filter="*"
            className={`c-pointer ${activeBtn("*")}`}
            onClick={handleFilterKeyChange("*")}
          >
            Show All
          </li>
          <li
            data-filter=".design"
            className={`c-pointer ${activeBtn("design")}`}
            onClick={handleFilterKeyChange("design")}
          >
            Web Design
          </li>
          <li
            data-filter=".marketing"
            className={`c-pointer ${activeBtn("marketing")}`}
            onClick={handleFilterKeyChange("marketing")}
          >
            Marketing
          </li>
          <li
            data-filter=".development"
            className={`c-pointer ${activeBtn("development")}`}
            onClick={handleFilterKeyChange("development")}
          >
            Development
          </li>
          <li
            data-filter=".technology"
            className={`c-pointer ${activeBtn("technology")}`}
            onClick={handleFilterKeyChange("technology")}
          >
            IT &amp; Technology
          </li>
          <li
            data-filter=".photography"
            className={`c-pointer ${activeBtn("photography")}`}
            onClick={handleFilterKeyChange("photography")}
          >
            Photography
          </li>
        </ul> */}
        <div className="row coach-active justify-content-center">
          {Array.isArray(collegeList) &&
            !!collegeList?.length &&
            collegeList?.map((collegeData, index) => (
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
                    {/* <span className="label">Basic Coach</span> */}
                    <h4>
                      <Link href={`/colleges/${collegeData?.slug}`}>
                        {collegeData?.fullName}
                      </Link>
                    </h4>
                    <p
                      dangerouslySetInnerHTML={{
                        __html: `${collegeData?.description}`,
                      }}
                      className={styles.description}
                    ></p>
                    <div className="ratting-price">
                      {/* <div className="ratting">
                        <i className="fas fa-star" />
                        <i className="fas fa-star" />
                        <i className="fas fa-star" />
                        <i className="fas fa-star" />
                        <i className="fas fa-star" />
                      </div> */}
                      <span className="label mb-0">
                        <i className="far fa-file-alt" />{" "}
                        {collegeData?.collegeType} University
                      </span>
                    </div>
                    <ul className="coach-footer">
                      <Link href={`/colleges/${collegeData?.slug}`}>
                        Read more
                      </Link>
                      {/* <li>
                        <i className="far fa-user" />
                        <span>seats</span>
                      </li> */}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
        </div>
        <div className="text-center pb-md-5 pt-5">
          {/* <Link href="/course-grid"> */}
          <Link href="/colleges">
            <a className="theme-btn">
              View all colleges <i className="fas fa-arrow-right" />
            </a>
          </Link>
        </div>
      </div>
    </section>
  );
};
export default Index1Isotope;
