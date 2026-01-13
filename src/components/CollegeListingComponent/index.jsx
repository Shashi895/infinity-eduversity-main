import React, { useEffect, useState } from "react";
import styles from "./CollegeListingComponent.module.css";
import { MdLocationPin } from "react-icons/md";
import { GoDotFill } from "react-icons/go";
import Pagination from "../common/Pagination";
import { useRouter } from "next/router";
import { getCollegesWithFilters } from "../../api";
import Link from "next/link";

const CollegeCard = ({ collegeData }) => {
  return (
    <div
      className={`${styles.collegeCard} d-md-flex justify-content-between mb-30`}
    >
      <div className={`${styles.collegeDetails} d-md-flex`}>
        <img
          className={styles.collegeImage}
          src={collegeData?.logo}
          alt={collegeData?.name}
        />
        <div className={`${styles.content} pl-md-4`}>
          <h4 className={`${styles.collegeName} mb-0`}>
            {collegeData?.fullName}
          </h4>
          <div
            className={styles.description}
            dangerouslySetInnerHTML={{
              __html: collegeData?.description,
            }}
          />
          <div
            className={`${styles.locationContainer} d-flex justify-content-start align-items-center pt-md-4 pt-4`}
          >
            <div className="d-flex align-items-center">
              <MdLocationPin />{" "}
              <span>
                {!!collegeData?.city && collegeData?.city + ", "}{" "}
                {!!collegeData?.state && collegeData?.state + ", "}{" "}
                {!!collegeData?.country && collegeData?.country}
              </span>
            </div>
            {collegeData?.yearOfEstabilish && (
              <div className="d-flex align-items-center">
                <GoDotFill />{" "}
                <span>Established in {collegeData?.yearOfEstabilish}</span>
              </div>
            )}
            {collegeData?.rankings && (
              <div className="d-flex align-items-center">
                <GoDotFill />{" "}
                <span>University Rankings # {collegeData?.rankings}</span>
              </div>
            )}
            <div className="d-flex align-items-center">
              <GoDotFill /> <span>{collegeData?.collegeType}</span>
            </div>
          </div>
          {/* {!!collegeData?.courses?.length && (
            <div
              className={`${styles.numberOfCoursesContainer} d-md-flex mt-4`}
            >
              <div>
                No of programs: <span>{collegeData?.courses?.length}</span>
              </div>
              <div>
                Fee range: &#8377;<span>{collegeData?.courses?.[0]?.fee}</span>
              </div>
            </div>
          )} */}
        </div>
      </div>
      <div
        className={`${styles.buttonsContainer} text-uppercase d-flex flex-md-column pl-md-4 align-items-center justify-content-center mt-md-0 mt-4`}
      >
        <a
          target="_blank"
          href="https://drive.google.com/file/d/1uCXQA216YXK1OD0RV5a8NSYppVtYhkTn/view"
        >
          <button className={styles.outlineButton}>Brochure</button>
        </a>
        <Link href={`/colleges/${collegeData?.slug}`}>
          <button className={styles.filledButton}>Read more</button>
        </Link>
      </div>
    </div>
  );
};

const CollegeListingComponent = () => {
  const router = useRouter();
  const { query } = router;

  const [colleges, setColleges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [filters, setFilters] = useState({
    page: 1,
  });

  useEffect(() => {
    if (router.isReady && query) {
      setFilters((prev) => ({
        ...prev,
        page: currentPage || 1,
      }));
    }
  }, []);

  useEffect(() => {
    setFilters((prev) => ({
      ...prev,
      page: currentPage,
    }));
  }, [currentPage]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setLoading(true);
      fetchColleges(filters);
    }, [1000]);
    return () => {
      clearTimeout(timeout);
    };
  }, [filters]);

  const fetchColleges = async (filters) => {
    try {
      const res = await getCollegesWithFilters(filters);
      setColleges([...res?.data?.data]);
      // setCurrentPage(1);
      setTotalPages(res?.data?.totalPages);
      setTotalCount(res?.data?.totalCount);
      setLoading(false);
    } catch (err) {
      console.log("error", err);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    let currQuery = {};
    currQuery = { ...filters, [name]: value };
    currQuery = removeEmptyValues(currQuery);
    router.query = { ...currQuery };
    router.replace(router);
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleApplyFilterBtnClick = () => {
    setLoading(true);
    fetchColleges(filters);
  };

  const handleResetBtnClick = () => {
    setFilters({
      page: 1,
      collegeType: "",
      state: "",
      city: "",
      fullName: "",
    });
    let currQuery = {
      page: 1,
      collegeType: "",
      state: "",
      city: "",
      fullName: "",
    };
    currQuery = removeEmptyValues(currQuery);
    router.query = { ...currQuery };
    router.replace(router);

    setLoading(true);
    fetchColleges({
      page: 1,
      collegeType: "",
      state: "",
      city: "",
      fullName: "",
    });
  };

  return (
    <>
      <section className={`${styles.sectionHeader} pt-130 pb-30`}>
        <div className="container-xl">
          <h4>Top Universities & Colleges</h4>
        </div>
      </section>
      <div className="container-xl pb-4">
        {loading ? (
          <div className="preloader" />
        ) : (
          <section className={`${styles.collegeListContainer} pt-30 pb-5`}>
            <p className="text-center">{totalCount} Results | MBBS Colleges</p>
            {colleges.map((item, index) => (
              <CollegeCard collegeData={item} key={`college-card-${index}`} />
            ))}
          </section>
        )}

        <Pagination
          className="pagination-bar"
          currentPage={currentPage}
          totalCount={totalCount}
          pageSize={15}
          onPageChange={(page) => setCurrentPage(page)}
        />
      </div>
    </>
  );
};

export default CollegeListingComponent;
