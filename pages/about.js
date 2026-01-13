import dynamic from "next/dynamic";
import Link from "next/link";
import Slider from "react-slick";
import PageBanner from "../src/components/PageBanner";
import Layout from "../src/layout/Layout";
import { testimonialtwoSlider } from "../src/sliderProps";
import { Modal } from "react-responsive-modal";
import { useState } from "react";
const ConsultationForm = dynamic(
  () => import("../src/components/common/ConsultationForm"),
  {
    ssr: false,
  }
);

const Counter = dynamic(() => import("../src/components/Counter"), {
  ssr: false,
});
const About = () => {
  const [open, setOpen] = useState(false);

  const onOpenModal = () => setOpen(true);
  const onCloseModal = () => setOpen(false);
  return (
    <>
      <Layout>
        <PageBanner
          pageName={"About us"}
          bannerImage="/assets/images/about-banner.avif"
        />
        {/* Page Banner End */}
        {/* About Section Start */}
        <section className="about-page-section py-4 my-4">
          <div className="container my-md-4">
            <div className="row align-items-center large-gap">
              <div className="col-lg-5">
                <div className="about-page-content wow fadeInLeft delay-0-2s">
                  <div className="section-title mb-30">
                    <span className="sub-title-two">About us</span>
                    <h3>
                      Finding the right university abroad that fits your budget
                      and requirements can be challenging
                    </h3>
                    <h3>Here its ends</h3>
                  </div>
                  <p>
                    Since 2006, Infinity Education has focused itself on
                    assisting students in realising their aspirations of
                    pursuing an MBBS abroad. Our area of expertise lies in
                    offering all-encompassing counsel and assistance to students
                    who want to become physicians, emphasising prospects Abroad.
                    To make every student's journey as successful and easy as
                    possible, our knowledgeable staff is dedicated to that goal.
                  </p>
                  <div className="about-btns pt-25">
                    <button className="theme-btn my-15" onClick={onOpenModal}>
                      Consult now <i className="fas fa-arrow-right" />
                    </button>
                    <Link href="/colleges">
                      <a className="read-more">
                        See Colleges <i className="fas fa-arrow-right" />
                      </a>
                    </Link>
                  </div>
                </div>
              </div>
              <div className="col-lg-5">
                <div className="about-page-middle rpt-55 rpb-30 wow fadeInRight delay-0-2s">
                  <img src="/assets/images/about/about-page.png" alt="About" />
                  <div className="circle-content">
                    <b>10+</b>
                    <span>Years Of Experience</span>
                  </div>
                </div>
              </div>
              <div className="col-lg-2">
                <div className="counter-wrap style-two wow fadeInRight delay-0-4s">
                  <div className="success-item">
                    <span
                      className="count-text plus"
                      data-speed={3000}
                      data-stop={500}
                    >
                      <Counter end={500} />
                    </span>
                    <span>Students Guided</span>
                  </div>
                  <div className="success-item">
                    <span
                      className="count-text plus"
                      data-speed={3000}
                      data-stop={100}
                    >
                      <Counter end={100} />
                    </span>
                    <span>Universities Partnered</span>
                  </div>
                  <div className="success-item">
                    <span
                      className="count-text percent"
                      data-speed={3000}
                      data-stop={95}
                    >
                      <Counter end={95} />
                    </span>
                    <span>Admission Success Rate</span>
                  </div>
                  <div className="success-item">
                    <span
                      className="count-text percent"
                      data-speed={3000}
                      data-stop={100}
                    >
                      <Counter end={100} />
                    </span>
                    <span>Excellence in Counseling</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* About Section End */}
        {/* Features Section Start */}
        <section className="features-section-three rel z-1 py-4 my-4">
          <div className="container my-md-4">
            <div className="section-title text-center mb-55">
              <span className="sub-title-two">Why Infinity Eduversity?</span>
              <h2>Opportunity for your medical dream</h2>
            </div>
            <div className="row justify-content-center align-items-stretch gap-4">
              <div className="col-lg-4 col-sm-6 pb-4">
                <div className="feature-three-item wow fadeInUp delay-0-2s h-100">
                  <div className="icon">
                    <img
                      src="/assets/images/about/about-opportunity-1.svg"
                      alt="Icon"
                      className="w-25"
                    />
                  </div>
                  <h4 className="pt-4 mb-2">
                    Specialised Guidance and Counselling
                  </h4>
                  <p>
                    A lot of students need to know which university or which
                    nation to apply to. The team of experienced and conversant
                    counsellors can help with this by assisting you in
                    determining your requirements and objectives. They greatly
                    simplify the process by offering individualised career
                    counselling and admission help. <br />
                    Our counsellors have a great deal of expertise and skill.
                    They are qualified to assist you in locating the top
                    university for your study abroad experience while taking
                    your unique needs and goals into account. We provide some of
                    the best options to assist you in realising your dream of
                    becoming a successful doctor, with a range of more than 50
                    reputable medical universities spread over more than 20
                    countries.
                  </p>
                  {/* <Link href="/about">
                  <a className="details-btn">
                    <i className="fas fa-long-arrow-alt-right" />
                  </a>
                </Link> */}
                </div>
              </div>
              <div className="col-lg-4 col-sm-6 pb-4">
                <div className="feature-three-item wow fadeInUp delay-0-4s h-100">
                  <div className="icon">
                    <img
                      src="/assets/images/about/about-opportunity-4.svg"
                      alt="Icon"
                      className="w-25"
                    />
                  </div>
                  <h4 className="pt-4 mb-2">Fully Admission Support</h4>
                  <p>
                    Studying MBBS overseas requires a lot of paperwork and
                    formalities. At every stage, the team at Infinity Education
                    offers comprehensive admissions advice. We provide extensive
                    support from the first application procedure until the
                    admissions process. This covers support with loan
                    applications, travel planning, documentation, and foreign
                    exchange. We want the admissions process to be as simple as
                    we can so you may concentrate on your academics and future
                    profession.
                  </p>
                  {/* <Link href="/about">
                  <a className="details-btn">
                    <i className="fas fa-long-arrow-alt-right" />
                  </a>
                </Link> */}
                </div>
              </div>
              <div className="col-lg-4 col-sm-6 pb-4">
                <div className="feature-three-item wow fadeInUp delay-0-6s h-100">
                  <div className="icon">
                    <img
                      src="/assets/images/about/about-opportunity-2.svg"
                      alt="Icon"
                      className="w-25"
                    />
                  </div>
                  <h4 className="pt-4 mb-2">Pre-Departure Consultation</h4>
                  <p>
                    It can be intimidating to get ready for life in a new
                    nation. We hold a pre-departure ceremony for every student
                    enrolling in a medical university to facilitate this
                    transition. Students can make acquaintances, connect with
                    their peers, and familiarise themselves with the new setting
                    during this event. Students receive important information
                    and instructions during this event to ensure a seamless
                    transition and the most out of their time Abroad.
                  </p>
                  {/* <Link href="/about">
                  <a className="details-btn">
                    <i className="fas fa-long-arrow-alt-right" />
                  </a>
                </Link> */}
                </div>
              </div>
              <div className="col-lg-4 col-sm-6 pb-4">
                <div className="feature-three-item wow fadeInUp delay-0-8s h-100">
                  <div className="icon">
                    <img
                      src="/assets/images/about/about-opportunity-3.svg"
                      alt="Icon"
                      className="w-25"
                    />
                  </div>
                  <h4 className="pt-4 mb-2">Advantages Upon Arrival</h4>
                  <p>
                    Students can experience the incomparable benefits of
                    studying MBBS with wide-ranging advantages after they arrive
                    in Russia. We help with the university's final paperwork,
                    housing accommodations, and even Indian canteens for comfort
                    food selections. Furthermore, free calls and local SIM cards
                    are given to students to assist them stay in touch with
                    their relatives. We also help with making travel plans,
                    extending visas as needed, and acquiring the Certificate of
                    Equivalency from the destination nation's Ministry of
                    Education
                  </p>
                  {/* <Link href="/about">
                  <a className="details-btn">
                    <i className="fas fa-long-arrow-alt-right" />
                  </a>
                </Link> */}
                </div>
              </div>
              <div className="col-lg-4 col-sm-6 pb-4">
                <div className="feature-three-item wow fadeInUp delay-0-2s h-100">
                  <div className="icon">
                    <img
                      src="/assets/images/about/about-opportunity-1.svg"
                      alt="Icon"
                      className="w-25"
                    />
                  </div>
                  <h4 className="pt-4 mb-2">Experience and Flexibility</h4>
                  <p>
                    Our track record of helping more than 15,000 students pursue
                    prosperous medical careers speaks for itself, as does our
                    honesty. Our extensive reach throughout India allows us to
                    engage with more students and present them with more
                    options. We take great satisfaction in helping students
                    attain their goals by assisting them at every turn along the
                    way.
                  </p>
                  {/* <Link href="/about">
                  <a className="details-btn">
                    <i className="fas fa-long-arrow-alt-right" />
                  </a>
                </Link> */}
                </div>
              </div>
              <div className="col-lg-4 col-sm-6 pb-4">
                <div className="feature-three-item wow fadeInUp delay-0-4s h-100">
                  <div className="icon">
                    <img
                      src="/assets/images/about/about-opportunity-4.svg"
                      alt="Icon"
                      className="w-25"
                    />
                  </div>
                  <h4 className="pt-4 mb-2">Our Goal</h4>
                  <p>
                    Our mission is to help students realise their dreams by
                    giving them the direction and encouragement they need to
                    succeed. Our goal is to increase public knowledge of MBBS
                    programs available in abroad and other nations, supporting
                    the demands of international students.
                    <br />
                    <br />
                  </p>
                  {/* <Link href="/about">
                  <a className="details-btn">
                    <i className="fas fa-long-arrow-alt-right" />
                  </a>
                </Link> */}
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Why Learn Start */}
        <section className="why-learn-area pb-4 mb-4">
          <div className="container">
            <div className="row align-items-center large-gap wow fadeInLeft delay-0-2s">
              <div className="col-lg-6">
                <div className="why-learn-content rmb-35">
                  <div className="section-title mb-30">
                    <span className="sub-title-two">Why choose us?</span>
                    <h2>Choose us because we're focused on your success!</h2>
                  </div>
                  <p>
                    Join Infinity Eduversity and make your dream of a successful
                    medical career abroad a reality. With over 18 years of
                    experience, we've guided more than 20,000 students in
                    choosing the right university from our network of 300+
                    partners. We're here to support you every step of the way,
                    from selecting the best university to ensuring you smoothly
                    transition and complete your studies
                  </p>
                  <div className="why-learn-feature pt-30">
                    <div className="row">
                      <div className="col-sm-6">
                        <div className="feature-three-item">
                          <div className="icon">
                            <img
                              src="/assets/images/about/about-vision.svg"
                              alt="Icon"
                              className="w-25"
                            />
                          </div>
                          <h4>Our Vision</h4>
                          <p>
                            To be the leading MBBS counseling service, guiding
                            students worldwide to achieve their medical career
                            dreams.
                          </p>
                          {/* <Link href="/about">
                          <a className="read-more color-two">
                            Read more <i className="fas fa-arrow-right" />
                          </a>
                        </Link> */}
                        </div>
                      </div>
                      <div className="col-sm-6">
                        <div className="feature-three-item">
                          <div className="icon">
                            <img
                              src="/assets/images/about/about-mission.svg"
                              alt="Icon"
                              className="w-25"
                            />
                          </div>
                          <h4>Our Mission</h4>
                          <p>
                            To provide personalized, expert guidance and
                            support, ensuring every student secures admission to
                            their ideal medical college
                          </p>
                          {/* <Link href="/about">
                          <a className="read-more color-two">
                            Read more <i className="fas fa-arrow-right" />
                          </a>
                        </Link> */}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="why-learn-image wow fadeInRight delay-0-2s">
                  <img
                    src="/assets/images/about/about-misc.png"
                    alt="Why Learn"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Why Learn End */}
        {/* Testimonials Section Start */}
        <div className="py-4 my-4 testimonials-new">
          <section className="testimonials-section-two rel z-1 wow fadeInUp delay-0-2s my-4">
            <div className="container my-4">
              <Slider
                {...testimonialtwoSlider}
                className="testimonial-two-wrap"
              >
                <div className="testimonial-item-two">
                  <div className="testimonial-author-two">
                    <img
                      src="/assets/images/about/about-ananya-gupta.avif"
                      alt="Author"
                    />
                  </div>
                  <div className="testimonial-content-two">
                    <div className="designation">
                      <h3>Ananya Gupta</h3>
                      {/* <span>Business Manager</span> */}
                    </div>
                    <p>
                      Infinity Eduversity guided me through every step of the
                      MBBS admission process. Their personalized approach and
                      expert advice helped me secure a spot at a top medical
                      college in Russia. I couldn't have done it without them!
                    </p>
                    <div className="ratting">
                      <i className="fas fa-star" />
                      <i className="fas fa-star" />
                      <i className="fas fa-star" />
                      <i className="fas fa-star" />
                      <i className="fas fa-star" />
                    </div>
                  </div>
                </div>
                <div className="testimonial-item-two">
                  <div className="testimonial-author-two">
                    <img
                      src="/assets/images/about/about-rahul-mehta.avif"
                      alt="Author"
                    />
                  </div>
                  <div className="testimonial-content-two">
                    <div className="designation">
                      <h3>Rahul Mehta</h3>
                      {/* <span>Business Manager</span> */}
                    </div>
                    <p>
                      I was overwhelmed by the application process, but Infinity
                      Eduversity made it so easy. Their counselors are
                      knowledgeable and supportive, and they helped me get
                      admitted to a prestigious medical college in India. Highly
                      recommended!
                    </p>
                    <div className="ratting">
                      <i className="fas fa-star" />
                      <i className="fas fa-star" />
                      <i className="fas fa-star" />
                      <i className="fas fa-star" />
                      <i className="fas fa-star" />
                    </div>
                  </div>
                </div>
                <div className="testimonial-item-two">
                  <div className="testimonial-author-two">
                    <img
                      src="/assets/images/about/about-priya-desai.avif"
                      alt="Author"
                    />
                  </div>
                  <div className="testimonial-content-two">
                    <div className="designation">
                      <h3>Priya Desai</h3>
                      {/* <span>Business Manager</span> */}
                    </div>
                    <p>
                      The team at Infinity Eduversity is amazing! They provided
                      me with all the information and guidance I needed to get
                      into a top medical university in Bangladesh. Their support
                      was invaluable, and I am now on my way to becoming a
                      doctor.
                    </p>
                    <div className="ratting">
                      <i className="fas fa-star" />
                      <i className="fas fa-star" />
                      <i className="fas fa-star" />
                      <i className="fas fa-star" />
                      <i className="fas fa-star" />
                    </div>
                  </div>
                </div>
                <div className="testimonial-item-two">
                  <div className="testimonial-author-two">
                    <img
                      src="/assets/images/about/about-kunal-singh.avif"
                      alt="Author"
                    />
                  </div>
                  <div className="testimonial-content-two">
                    <div className="designation">
                      <h3>Kunal Singh</h3>
                    </div>
                    <p>
                      I was unsure about studying abroad, but Infinity
                      Eduversity made the process smooth and stress-free. Thanks
                      to their expert counseling, I am now studying medicine at
                      a renowned university in Nepal. I am so grateful for their
                      help!
                    </p>
                    <div className="ratting">
                      <i className="fas fa-star" />
                      <i className="fas fa-star" />
                      <i className="fas fa-star" />
                      <i className="fas fa-star" />
                      <i className="fas fa-star" />
                    </div>
                  </div>
                </div>
              </Slider>
            </div>
          </section>
        </div>
        {/* Testimonials Section End */}
        {/* Partner Section Start */}
        {/* <section className="partner-section rel z-1 pt-120 rpt-90 pb-75 rpb-55">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="categories-content mb-50 wow fadeInRight delay-0-2s">
                <div className="section-title mb-25">
                  <span className="sub-title-two">Global Partners</span>
                  <h2>We’ve More Then 235+ Global Partners</h2>
                </div>
                <Link href="/about">
                  <a className="read-more mt-5">
                    View more partners <i className="fas fa-arrow-right" />
                  </a>
                </Link>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="logo-inner style-two wow fadeInLeft delay-0-2s">
                <div className="logo-item">
                  <Link href="/about">
                    <img
                      src="/assets/images/client-logos/client-logo-two1.png"
                      alt="Client Logo"
                    />
                  </Link>
                </div>
                <div className="logo-item">
                  <Link href="/about">
                    <img
                      src="/assets/images/client-logos/client-logo-two2.png"
                      alt="Client Logo"
                    />
                  </Link>
                </div>
                <div className="logo-item">
                  <Link href="/about">
                    <img
                      src="/assets/images/client-logos/client-logo-two3.png"
                      alt="Client Logo"
                    />
                  </Link>
                </div>
                <div className="logo-item">
                  <Link href="/about">
                    <img
                      src="/assets/images/client-logos/client-logo-two4.png"
                      alt="Client Logo"
                    />
                  </Link>
                </div>
                <div className="logo-item">
                  <Link href="/about">
                    <img
                      src="/assets/images/client-logos/client-logo-two5.png"
                      alt="Client Logo"
                    />
                  </Link>
                </div>
                <div className="logo-item">
                  <Link href="/about">
                    <img
                      src="/assets/images/client-logos/client-logo-two6.png"
                      alt="Client Logo"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section> */}
      </Layout>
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
    </>
  );
};
export default About;
