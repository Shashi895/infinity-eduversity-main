import React from "react";
import { getCollegesWithFilters, getCountryById } from "../../src/api";
import Layout from "../../src/layout/Layout";
import CountriesDetailsComponent from "../../src/components/CountriesDetailsComponent";

const CountryDetailsPage = (props) => {
  if (!props?.countryData) {
    return <div className="preloader" />;
  }
  return (
    <Layout>
      <CountriesDetailsComponent {...props} />
    </Layout>
  );
};

export const getServerSideProps = async (ctx) => {
  const { query } = ctx;
  const slug = query.slug;
  let countryData = null;
  let colleges = null;

  try {
    const res = await getCountryById(slug);
    countryData = res?.data?.data;
  } catch (error) {}

  try {
    const res = await getCollegesWithFilters({
      country: countryData?.name,
    });
    colleges = res?.data?.data || [];
  } catch (error) {}

  return {
    props: {
      countryData,
      colleges,
    },
  };
};

export default CountryDetailsPage;
