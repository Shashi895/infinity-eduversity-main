import Link from "next/link";
import { Fragment } from "react";
import Newsletters from "../components/Newsletters";

const Footer = () => {
  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return <Footer1 scrollTop={scrollTop} />;
};
export default Footer;

const FollowIcon = () => (
    <Fragment>
      <Link href="/contact">
        <a>
          <i className="fab fa-facebook-f" />
        </a>
      </Link>
      <Link href="/contact">
        <a>
          <i className="fab fa-twitter" />
        </a>
      </Link>
      <Link href="/contact">
        <a>
          <i className="fab fa-linkedin-in" />
        </a>
      </Link>
      <Link href="/contact">
        <a>
          <i className="fab fa-youtube" />
        </a>
      </Link>
    </Fragment>
  ),
  Courses = () => (
    <Fragment>
      <li>
        <Link href="/colleges">Russia</Link>
      </li>
      <li>
        <Link href="/colleges">Kazakhstan</Link>
      </li>
      <li>
        <Link href="/colleges">China</Link>
      </li>
      <li>
        <Link href="/colleges">Bangladesh</Link>
      </li>
      <li>
        <Link href="/colleges">Nepal</Link>
      </li>
    </Fragment>
  ),
  Resources = () => (
    <Fragment>
      <li>
        <Link href="/">Home</Link>
      </li>
      <li>
        <Link href="/colleges">Colleges</Link>
      </li>
      <li>
        <Link href="/about">About</Link>
      </li>
      <li>
        <Link href="/blog">Blog</Link>
      </li>
      <li>
        <Link href="/contact">Contact us</Link>
      </li>
      <li>
        <Link href="/faqs">FAQ's</Link>
      </li>
    </Fragment>
  ),
  FooterBottom = () => (
    <Fragment>
      <li>
        <Link href="/faqs">Faqs</Link>
      </li>
      <li>
        <Link href="/contact">Links</Link>
      </li>
      <li>
        <Link href="/about">About</Link>
      </li>
      <li>
        <Link href="/contact">Payments</Link>
      </li>
    </Fragment>
  ),
  CopyRight = () => (
    <p>
      © {new Date().getFullYear()}. <Link href="/">Infinity Eduversity</Link>{" "}
      All rights reserved.
    </p>
  ),
  Footer1 = ({ scrollTop }) => (
    <footer className="main-footer bg-blue text-white pt-75">
      <div className="container">
        <div className="row justify-content-between">
          <div className="col-lg-3 col-sm-4">
            <div className="footer-widget about-widget">
              <h5 className="footer-title">About Us</h5>
              <p>
                Our expert counselors provide personalized guidance to ensure
                you achieve your dream of becoming a doctor.
              </p>
              <h5 className="pt-5">Follow Us</h5>
              <div className="social-style-one">
                <FollowIcon />
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-md-3 col-6">
            <div className="footer-widget menu-widget">
              <h5 className="footer-title">Colleges</h5>
              <ul>
                <Courses />
              </ul>
            </div>
          </div>
          <div className="col-lg-3 col-md-3 col-6">
            <div className="footer-widget menu-widget">
              <h5 className="footer-title">Quick links</h5>
              <ul>
                <Resources />
              </ul>
            </div>
          </div>
          <div className="col-lg-3">
            <div className="footer-widget contact-info-widget">
              <h5 className="footer-title">Get In Touch</h5>
              <ul>
                <li>
                  <i className="fas fa-map-marker-alt" /> Wave One Gold, 21
                  Floor, Office No-12, Sector 18, Noida, Delhi NCR.
                </li>
                <li>
                  <i className="far fa-envelope" />{" "}
                  <a href="mailto:info@infinityeduversity.com">
                    info@infinityeduversity.com
                  </a>
                </li>
                <li>
                  <i className="fas fa-phone" />{" "}
                  <a href="callto:+919818472111">+91 9818472111</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="copyright-area bg-blue rel">
        <div className="container">
          <div className="copyright-inner">
            <CopyRight />
            <ul className="footer-menu">
              <FooterBottom />
            </ul>
          </div>
        </div>
        {/* Scroll Top Button */}
        <button
          className="scroll-top scroll-to-target"
          data-target="html"
          style={{ display: "inline-block" }}
          onClick={() => scrollTop()}
        >
          <span className="fas fa-angle-double-up" />
        </button>
      </div>
    </footer>
  );
