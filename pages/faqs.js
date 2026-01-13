import { useState } from "react";
import { Accordion, Nav, Tab } from "react-bootstrap";
import PageBanner from "../src/components/PageBanner";
import WellernAccordion from "../src/components/WellernAccordion";
import Layout from "../src/layout/Layout";

const Faq = () => {
  const faqsLeft = [
    {
      title: "What services does your counselling agency offer?",
      body: "We provide guidance and support for students seeking admission to medical colleges in India and abroad, inlcuding application assistance, exam preparation tips, and more.",
    },
    {
      title:
        "Which countries do you provide counselling for studying medicine abroad?",
      body: "We offer counselling for medical colleges in countries such ad Russia, Bangladesh, Nepal and othe popular destinations.",
    },
    {
      title:
        "What are the eligibility criteria for studying medicine in India and abroad?",
      body: "Eligibility criteria varies depending on the country and specific college, but generally includes academic qualifications, entrance exams, and language proficiency.",
    },
    {
      title: "Do you assist with the entrance exam preparation?",
      body: "Yes, we provide resources and guidance for preparing for medical entrance exams like NEET and others required by foreign universities.",
    },
    {
      title: "What is the process of applying to a medical college abroad?",
      body: "The process typically involves selecting a suitable college, submitting applications, obtaining necessary documents, and preparing for entrance exams or interviews",
    },
    {
      title:
        "Are there any scholarships available for studying medicine abroad?",
      body: "Yes, there are various scholarships and financial aid options available. We cam assist in identifying and applying for these opportunities.",
    },
    {
      title: "What is the cost of studying medicine abroad compared to India?",
      body: "Cost vary depending on the country and institution. We provide detailed information on tution fees, living expenses, and other related costs.",
    },
    {
      title: "How do you support students after they secure admission?",
      body: "We offer support with visa applications, travel arrangements, accomodation and settling into the new environment.",
    },
    {
      title: "What are the advatanges of studying medicine abroad?",
      body: "Studying abroad can offer exposure to different medical practices, cultural experiences, and sometimes for affordable education compared to private colleges in India.",
    },
    {
      title:
        "Can you help with post-graduation opportunities and carrier counselling?",
      body: "Yes, we offer guidance on post-graduation pathways, including further studies, residency programs and career options in India and abroad.",
    },
    {
      title: "How can I schedule a counselling session with your team?",
      body: "You can schedule a session through our website, email or by calling our office. We offer both in-person and virtual consultations.",
    },
    {
      title: "Is there a success rate for students you've counseled?",
      body: "While success rate can vary, we pride ourselves on our comprehensive support and high success rate in helping students gain admission to their desired medical colleges.",
    },
  ];
  const [active, setActive] = useState(`a1`);
  const onClick = (value) => {
    setActive(value === active ? "" : value);
  };
  return (
    <div className="row">
      <div className="col-12">
        {faqsLeft.map((faq, i) => (
          <WellernAccordion
            title={faq.title}
            onClick={() => onClick(`a${i + 1}`)}
            active={active}
            eventName={`a${i + 1}`}
            key={i}
          >
            <p>{faq.body}</p>
          </WellernAccordion>
        ))}
      </div>
    </div>
  );
};

export const FAQComponent = () => (
  <section className="faqs-section wow fadeInUp delay-0-2s">
    <div className="container py-4 my-4">
      <div className="section-title mb-35">
        <span className="sub-title-two">Have Any Questions?</span>
        <h2>Frequently Asked Questions</h2>
      </div>
      <Tab.Container defaultActiveKey={"tabContent1"}>
        <Tab.Content className="tab-content faq-accordion">
          <Tab.Pane className="tab-pane fade" eventKey="tabContent1">
            <Accordion defaultActiveKey="a1">
              <Faq />
            </Accordion>
          </Tab.Pane>
        </Tab.Content>
      </Tab.Container>
    </div>
  </section>
);

const Faqs = () => {
  return (
    <Layout>
      <PageBanner pageName={"FAQ's"} />
      <FAQComponent />
      {/* FAQ's Section End */}
      {/* Video Section Start */}
      {/* <div className="video-section wow fadeInUp delay-0-2s">
        <div className="container">
          <div className="video-inner overlay">
            <img src="/assets/images/video/video-section-bg.jpg" alt="Video" />
            <a
              href="https://www.youtube.com/watch?v=9Y7ma241N8k"
              className="mfp-iframe video-play"
            >
              <i className="fas fa-play" />
            </a>
          </div>
        </div>
      </div> */}
      {/* Video Section End */}
      {/* FAQs Form Area Start */}
      {/* <section className="faq-form-area rel z-1 pt-120 rpt-90 pb-125 rpb-95">
        <div className="container">
          <div className="row large-gap align-items-center justify-content-between">
            <div className="col-lg-5">
              <div className="faqs-form-content rmb-65 wow fadeInRight delay-0-2s">
                <div className="section-title mb-25">
                  <span className="sub-title-two">Get in Touch ?</span>
                  <h2>Have Any Question On Minds ?</h2>
                </div>
                <p>
                  On the other hand we denounce with righteou indigntion and
                  dislike men who are so beguiled and drem the charms of
                  pleasure of the moment so blinded by desire
                </p>
                <div className="faq-contact-info pt-20">
                  <div className="icon">
                    <i className="fas fa-phone" />
                  </div>
                  <div className="content">
                    <h6>Phone Number</h6>
                    <a href="callto:+012(345)6789">+012(345) 67 89</a>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-7">
              <form
                onSubmit={(e) => e.preventDefault()}
                id="faq-form"
                className="faq-form wow fadeInLeft delay-0-2s"
                name="faq-form"
                action="#"
                method="post"
              >
                <div className="row clearfix ">
                  <div className="col-sm-6">
                    <div className="form-group">
                      <label htmlFor="full-name">
                        <i className="far fa-user" />
                      </label>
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
                  </div>
                  <div className="col-sm-6">
                    <div className="form-group">
                      <label htmlFor="phone">
                        <i className="fas fa-phone" />
                      </label>
                      <input
                        type="text"
                        id="phone"
                        name="phone"
                        className="form-control"
                        defaultValue=""
                        placeholder="Phone"
                        required=""
                      />
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div className="form-group">
                      <label htmlFor="faq-email">
                        <i className="far fa-envelope" />
                      </label>
                      <input
                        type="email"
                        id="faq-email"
                        name="faq-email"
                        className="form-control"
                        defaultValue=""
                        placeholder="Email Address"
                        required=""
                      />
                    </div>
                  </div>
                  <div className="col-sm-6 mb-30">
                    <div className="form-group">
                      <select name="subject" id="subject">
                        <option value="Subject">Subject</option>
                        <option value="Instructors">Instructors</option>
                        <option value="Pricing">Pricing</option>
                        <option value="Setting">Setting</option>
                      </select>
                    </div>
                  </div>
                  <div className="col-sm-12">
                    <div className="form-group">
                      <label htmlFor="message">
                        <i className="fas fa-pencil-alt" />
                      </label>
                      <textarea
                        name="message"
                        id="message"
                        className="form-control"
                        rows={4}
                        placeholder="Why you would like to discuss"
                        required=""
                        defaultValue={""}
                      />
                    </div>
                  </div>
                  <div className="col-sm-12">
                    <div className="form-group mb-0 form-btn-label">
                      <button type="submit" className="theme-btn">
                        Send Message <i className="fas fa-arrow-right" />
                      </button>
                      <div className="custom-control custom-radio">
                        <input
                          type="radio"
                          className="custom-control-input"
                          id="privacy-policy"
                          name="privacy"
                          required=""
                        />
                        <label
                          className="custom-control-label"
                          htmlFor="privacy-policy"
                        >
                          I ageree with the privacy policy
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section> */}
    </Layout>
  );
};
export default Faqs;
