import React from "react";
import { useRouter } from "next/router";
import type { NextPage } from "next";
import withauth from "../../hoc/withauth";
import Edit from "@components/products/editItems/Edit";
import Navbar from "@components/Layout/Navbar/Navbar";
import Sidebarr from "@components/Layout/Sidebarr/Sidebarr";
import { Section } from "@components/comman/Style";
import { useGetSingleProducts } from "@apolloo/actions";

const Home: NextPage = withauth(() => {
  const router = useRouter();
  const { id } = router.query;

  const { loading, error, data } = useGetSingleProducts({
    variables: { id: id },
    skip: !id,
  });

  if (loading || !data) {
    return null;
  }

  const productData = data.getSingleProducts || data.getProductById;

  return (
    <>
      <Navbar />
      <Section>
        <Sidebarr />
        <Edit products={productData} />
      </Section>
    </>
  );
}, "products");

export default Home;
