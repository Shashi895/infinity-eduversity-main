import React from "react";
import Layout from "../src/layout/Layout";
import CollegeListingComponent from "../src/components/CollegeListingComponent";
import { FAQComponent } from "./faqs";

const CollegeListingPage = () => {
  return (
    <Layout>
      <CollegeListingComponent />
      <FAQComponent />
    </Layout>
  );
};

export default CollegeListingPage;
