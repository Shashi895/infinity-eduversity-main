import Link from "next/link";
import { useEffect, useState } from "react";
import { stickyNav } from "../utils";
import MobileHeader from "./MobileHeader";
import { Modal } from "react-responsive-modal";

import dynamic from "next/dynamic";
import { WorkInAbroad } from "./Menu";
import { getCountries } from "../api";
const ConsultationForm = dynamic(
  () => import("../components/common/ConsultationForm"),
  {
    ssr: false,
  }
);

const Header = () => {
  const [open, setOpen] = useState(false);
  const [navToggle, setNavToggle] = useState(false);
  const [countriesList, setCountriesList] = useState([]);

  useEffect(() => {
    stickyNav();
  }, []);

  const fetchCountries = async () => {
    try {
      const res = await getCountries();
      const countriesList = res?.data?.data;
      setCountriesList([...countriesList]);
    } catch (error) {}
  };

  useEffect(() => {
    fetchCountries();
  }, []);

  const onOpenModal = () => setOpen(true);
  const onCloseModal = () => setOpen(false);

  return (
    <>
      <header className="main-header header-four">
        {/* Header-Top */}
        <div className="header-top bg-light-blue text-white">
          <div className="container-fluid">
            <div className="top-inner">
              <div className="top-left">
                <p>
                  <i class="fas fa-envelope" />{" "}
                  <a href="mailto:info@infinityeduversity.com">
                    info@infinityeduversity.com
                  </a>
                  {" | "}
                  <i class="fas fa-phone" />{" "}
                  <a href="tel:+919818472111">+91 9818472111</a>
                </p>
                {/* <p>
                <i className="fas fa-phone" /> <b>Hotline</b> :{" "}
                <a href="callto:+012(345)6789">+012 (345) 67 89</a>
              </p> */}
              </div>
              <div className="top-right d-flex align-items-center">
                <div className="social-style-two">
                  <Link href="/contact">
                    <i className="fab fa-twitter" />
                  </Link>
                  <Link
                    target="_blank"
                    href="https://www.facebook.com/Infinityeduversity/"
                  >
                    <i className="fab fa-facebook-f" />
                  </Link>
                  <Link
                    target="_blank"
                    href="https://www.instagram.com/infinityeduversity/"
                  >
                    <i className="fab fa-instagram" />
                  </Link>
                  <Link href="/contact">
                    <i className="fab fa-pinterest-p" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Header-Upper */}
        <div className="header-upper">
          <div className="container-fluid clearfix">
            <div className="header-inner d-flex align-items-center justify-content-between">
              <div className="logo-outer">
                <div className="logo">
                  <Link href="/">
                    <a>
                      <img
                        src="/assets/images/logos/logo-three.avif"
                        alt="Logo"
                        title="Logo"
                      />
                    </a>
                  </Link>
                </div>
              </div>
              <div className="nav-outer clearfix">
                {/* Main Menu */}
                <nav className="main-menu navbar-expand-lg">
                  <div className="navbar-header">
                    <div className="mobile-logo">
                      <Link href="/">
                        <a>
                          <img
                            src="/assets/images/logos/logo-three.avif"
                            alt="Logo"
                            title="Logo"
                            width="100%"
                          />
                        </a>
                      </Link>
                    </div>
                    {/* Toggle Button */}
                    <button
                      type="button"
                      className="navbar-toggle"
                      data-toggle="collapse"
                      data-target=".navbar-collapse"
                      onClick={() => setNavToggle(!navToggle)}
                    >
                      <span className="icon-bar" />
                      <span className="icon-bar" />
                      <span className="icon-bar" />
                    </button>
                  </div>
                  <div
                    className={`navbar-collapse collapse clearfix ${
                      navToggle ? "show" : ""
                    }`}
                  >
                    <Menus countriesList={countriesList} />
                    <MobileHeader countriesList={countriesList} />
                  </div>
                </nav>
                {/* Main Menu End*/}
              </div>
              {/* Menu Button */}
              <div className="menu-btns d-lg-flex d-none align-items-center">
                {/* <div className="nice-select">
                <span className="">English</span>
                <ul className="list">
                  <li data-value="English" className="option selected focus">
                    English
                  </li>
                  <li data-value="Chinese" className="option">
                    Bangla
                  </li>
                  <li data-value="Arabic" className="option">
                    Arabic
                  </li>
                </ul>
              </div> */}

                {/* <Link href="/contact"> */}
                <button className="theme-btn" onClick={onOpenModal}>
                  Start today
                </button>
              </div>
            </div>
          </div>
        </div>
        {/*End Header Upper*/}
      </header>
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
export default Header;

const Menus = ({ countriesList }) => (
  <ul className="navigation navbar-menu clearfix d-none d-lg-flex">
    <li>
      <Link href="/">
        <a>Home</a>
      </Link>
    </li>
    <li className="dropdown ">
      <a href="/mbbs-in-abroad">MBBS abroad</a>
      <ul>
        <WorkInAbroad countriesList={countriesList} />
      </ul>
      <div className="dropdown-btn">
        <span className="fas fa-chevron-down" />
      </div>
    </li>
    <li>
      <Link href="/colleges">
        <a>Colleges</a>
      </Link>
    </li>
    <li>
      <Link href="/about">
        <a>About</a>
      </Link>
    </li>
    {/* <li>
      <Link href="/blog">
        <a>Blog</a>
      </Link>
    </li> */}
    <li>
      <Link href="/contact">
        <a>Contact us</a>
      </Link>
    </li>
  </ul>
);
