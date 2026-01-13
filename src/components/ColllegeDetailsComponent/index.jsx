import React, { useState } from "react";
import PageBanner from "../PageBanner";
import CommonTable from "../CommonTable";
import styles from "./CollegeDetailsComponent.module.css";
import dynamic from "next/dynamic";
import { Modal } from "react-responsive-modal";

const ConsultationForm = dynamic(
  () => import("../../../src/components/common/ConsultationForm"),
  {
    ssr: false,
  }
);

const CollegeDetailsComponent = ({ collegeData }) => {
  const [open, setOpen] = useState(false);

  const onOpenModal = () => setOpen(true);
  const onCloseModal = () => setOpen(false);
  return (
    <>
      <PageBanner
        pageName={`${collegeData?.fullName} ${
          collegeData?.country ? `, ${collegeData?.country}` : ""
        }`}
        bannerImage={collegeData?.coverpic}
      />
      <section className="blog-details-area py-4 my-4">
        <div className="container py-md-4">
          <div className="row">
            <div className="col-lg-8">
              <div className="blog-details-wrap">
                <div
                  className={styles.description}
                  dangerouslySetInnerHTML={{
                    __html: collegeData?.description,
                  }}
                />
                {Array.isArray(collegeData?.courses) &&
                  collegeData?.courses?.length > 0 && (
                    <div className={`${styles.feesDetails} mb-4`}>
                      <h2>{collegeData?.fullName}'s courses and fees</h2>
                      {collegeData?.courses?.map((item, index) => (
                        <div
                          className="d-flex justify-content-between align-items-center mb-3"
                          key={`course-${index}`}
                        >
                          <p className="mb-0">
                            {item?.specialization
                              ? `${item.specialization} (${item?.name})`
                              : item?.name}
                          </p>
                          <div className="d-flex align-items-center gap-3">
                            <div className="pr-3">
                              <h6 className="mb-0">Annual Fees</h6>
                              <p className="text-primary mb-0">{item?.fee}</p>
                            </div>
                            <button
                              className="border border-primary p-2 text-primary bg-white"
                              onClick={onOpenModal}
                            >
                              Apply Now
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                {Array.isArray(collegeData?.tables) &&
                  collegeData?.tables?.length > 0 &&
                  collegeData?.tables?.map((item, index) => (
                    <CommonTable
                      key={`table-${index}]`}
                      striped
                      tableData={item}
                    />
                  ))}
                {Array.isArray(collegeData?.gallery) &&
                  collegeData?.gallery?.length > 0 && (
                    <div className={styles.galleryContainer}>
                      {collegeData?.gallery?.map((item, index) => (
                        <img src={item} key={`gallery-${index}`} />
                      ))}
                    </div>
                  )}
                {/* <div className="mt-50 mb-50">
                  <iframe
                    width="100%"
                    height="420"
                    src=""
                  />
                </div> */}
              </div>
            </div>
            <div className="col-lg-4">
              <div className="blog-sidebar">
                {/* <div className="widget widget-search wow fadeInUp delay-0-2s">
                  <form onSubmit={(e) => e.preventDefault()} action="#">
                    <input type="text" placeholder="Search Here" required="" />
                    <button
                      type="submit"
                      className="searchbutton fa fa-search"
                    />
                  </form>
                </div> */}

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
                {/* <div className="widget-recent-courses mb-50">
                  <h4 className="">Latest Post</h4>
                  <ul>
                    <li>
                      <div className="image">
                        <img
                          src="/assets/images/widgets/course1.jpg"
                          alt="Course"
                        />
                      </div>
                      <div className="content">
                        <span>June 15, 2024</span>
                        <h6>
                          <Link href="/course-details">
                            How to Beat MBBS Stress: Practical Strategies for
                            Medical Students
                          </Link>
                        </h6>
                      </div>
                    </li>
                    <li>
                      <div className="image">
                        <img
                          src="/assets/images/widgets/course2.jpg"
                          alt="Course"
                        />
                      </div>
                      <div className="content">
                        <span>June 15, 2024</span>
                        <h6>
                          <Link href="/course-details">
                            How Rus Education Simplifies MBBS in Russia for
                            Indian Students?
                          </Link>
                        </h6>
                      </div>
                    </li>
                    <li>
                      <div className="image">
                        <img
                          src="/assets/images/widgets/course3.jpg"
                          alt="Course"
                        />
                      </div>
                      <div className="content">
                        <span>June 15, 2024</span>
                        <h6>
                          <Link href="/course-details">
                            NEET UG 2024: Results, Controversy, and What’s Next?
                          </Link>
                        </h6>
                      </div>
                    </li>
                  </ul>
                </div>
                <div className="widget-categories">
                  <h4 className="">Categories</h4>
                  <ul>
                    <li>
                      <Link href="/blog">Business Coach </Link>{" "}
                      <span>(25)</span>
                    </li>
                    <li>
                      <Link href="/blog">Life Coach </Link> <span>(07)</span>
                    </li>
                    <li>
                      <Link href="/blog">Health Coach </Link> <span>(12)</span>
                    </li>
                    <li>
                      <Link href="/blog">Web Design </Link> <span>(55)</span>
                    </li>
                    <li>
                      <Link href="/blog">Web Development </Link>{" "}
                      <span>(14)</span>
                    </li>
                    <li>
                      <Link href="/blog">SEO Optimizations </Link>{" "}
                      <span>(30)</span>
                    </li>
                    <li>
                      <Link href="/blog">Digital Analysis </Link>{" "}
                      <span>(18)</span>
                    </li>
                  </ul>
                </div> */}
              </div>
            </div>
          </div>
        </div>
        <Modal
          open={open}
          onClose={onCloseModal}
          styles={{
            modal: {
              maxWidth: "1100px",
              width: "90%",
              padding: "unset",
              borderRadius: "8px",
            },
            overlay: {
              background: "rgba(0, 0, 0, 0.5)",
            },
            closeButton: {
              background: "transparent",
            },
          }}
          center
        >
          <ConsultationForm handleClose={onCloseModal} />
        </Modal>
      </section>
    </>
  );
};

export default CollegeDetailsComponent;
