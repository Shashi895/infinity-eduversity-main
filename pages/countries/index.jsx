import React from "react";
import Layout from "../../src/layout/Layout";
import { FAQComponent } from "../faqs";
import { getCountries } from "../../src/api";
import CountriesListingComponent from "../../src/components/CountriesListingComponent";

const CountriesListingPage = ({ countriesList }) => {
  return (
    <Layout>
      <CountriesListingComponent countriesList={countriesList} />
      <FAQComponent />
    </Layout>
  );
};

export const getServerSideProps = async () => {
  let countriesList = [];

  try {
    const res = await getCountries();
    countriesList = res?.data?.data;
  } catch (error) {}

  return {
    props: {
      countriesList,
    },
  };
};

export default CountriesListingPage;
