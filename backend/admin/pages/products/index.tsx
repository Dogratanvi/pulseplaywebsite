import React from "react";
import Products from "@components/products/products";
import Navbar from "@components/Layout/Navbar/Navbar";
import Sidebarr from "@components/Layout/Sidebarr/Sidebarr";
import { Section } from "@components/comman/Style";
import withauth from "../../hoc/withauth";

const Home = withauth(() => {
  return (
    <>
      <Navbar />
      <Section>
        <Sidebarr />
        <Products />
      </Section>
    </>
  );
}, "Products");

export default Home;
