import React from "react";
import type { NextPage } from "next";
import { useRouter } from "next/router";
import Add from "@components/comman/seo/form";
import Navbar from "@components/Layout/Navbar/Navbar";
import Sidebarr from "@components/Layout/Sidebarr/Sidebarr";
import { Section } from "@components/comman/Style";
import withauth from "../../../hoc/withauth";
import { useProductSeo, useProductEditSeo } from "@apolloo/actions";

const Home: NextPage = withauth(() => {
  const router = useRouter();

  const { data, loading, error } = useProductSeo({
    variables: { id: router.query.id },
    skip: !router.query.id,
  });

  const [add, { data: data1, error: err2, loading: loading3 }] =
    useProductEditSeo();

  return (
    <>
      <Navbar />
      <Section>
        <Sidebarr />
        {loading || !data ? null : (
          <Add
            add={add}
            data1={data1}
            section={"products"}
            loading={loading3}
            data={data?.getProductsSeo || data?.getProductSeo}
            query={router.query}
          />
        )}
      </Section>
    </>
  );
}, "products");

export default Home;
