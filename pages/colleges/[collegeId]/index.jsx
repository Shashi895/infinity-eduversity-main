import React from "react";
import Layout from "../../../src/layout/Layout";
import CollegeDetailsComponent from "../../../src/components/ColllegeDetailsComponent";
import { getCollegeById } from "../../../src/api";
import { FAQComponent } from "../../faqs";

const CollegeDetailsPage = (props) => {
  if (!props?.collegeData) {
    return <div className="preloader" />;
  }

  return (
    <Layout>
      <CollegeDetailsComponent {...props} />
      <FAQComponent />
    </Layout>
  );
};

export const getServerSideProps = async (ctx) => {
  const { query } = ctx;
  const collegeId = query.collegeId;
  let collegeData = null;

  try {
    const res = await getCollegeById(collegeId);
    collegeData = res?.data?.data;
  } catch (error) {}

  return {
    props: {
      collegeData,
    },
  };
};

export default CollegeDetailsPage;
