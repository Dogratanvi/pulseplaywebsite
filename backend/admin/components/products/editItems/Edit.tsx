import React from "react";
import dynamic from "next/dynamic";
const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });

import { useRouter } from "next/router";
import ImageUpload from "@components/List/ImageUpload";
import { useMutation, gql } from "@apollo/client";
import SvgUpload from "@components/List/SvgUpload";
import Image from "next/image";
import { toast } from "react-toastify";
import { useEditProducts, useGetAllTeam } from "@apolloo/actions";
import Video from "@components/List/video";
import { Section } from "@components/clients/editItems/Style";
import Items from "@components/List/Items";
import { useForm, SubmitHandler } from "react-hook-form";
import Description from "@components/List/Description";
import UplodSvg from "@components/svg/UplodSvg";
import Select from "react-select";
interface Img {
  img: string;
}
import NoSSR from "react-no-ssr";
import Danger from "@components/svg/Danger";
import ImageLayout from "@Image";
import { SubmitButton } from "@components/List/SubmitButton";
import ImageUploadLabel from "@components/List/ImageUploadLabel";

const Edit = ({ products, product, data: propData }: any) => {
  const currentProduct = products || product || propData || {};

  const modules = {
    toolbar: [[{ header: [1, 2, false] }]],
  };

  const [productVideo, setProductVideo] = React.useState(
    currentProduct.productVideo || currentProduct.productsVideo || ""
  );
  const [state, setstate] = React.useState(false);
  const [state2, setstate2] = React.useState(false);
  const [state3, setstate3] = React.useState(false);
  const [state4, setstate4] = React.useState(false);
  const [svg, setSvg] = React.useState(currentProduct.svg || "");
  const [productNameHeading, setProductNameHeading] = React.useState(
    currentProduct.productHeading || currentProduct.productsHeading || ""
  );
  const [cover, setCover] = React.useState(
    currentProduct.productCover || currentProduct.productsCover || ""
  );
  const [productAvatar, setAvatar] = React.useState(
    currentProduct.productAvatar || currentProduct.productsAvatar || ""
  );
  const router = useRouter();
  const [productPara1, setProductPara1] = React.useState(
    currentProduct.productPara1 || currentProduct.productsPara1 || ""
  );
  const [productImg1, setProductImg1] = React.useState(
    currentProduct.productImg1 || currentProduct.productsImg1 || ""
  );
  const [productImg2, setProductImg2] = React.useState(
    currentProduct.productImg2 || currentProduct.productsImg2 || ""
  );

  const [expert, setExpert] = React.useState(currentProduct.expert || []);
  const coverImage = async (data: any) => {
    await setCover(data);
    await setstate(false);
    toast.success("Image Upload");
  };
  const chImg1 = async (data: any) => {
    await setProductImg1(data);
    await setstate2(false);
    toast.success("Image Upload");
  };

  const chImg2 = async (data: any) => {
    await setProductImg2(data);
    await setstate3(false);
    toast.success("Image Upload");
  };
  const avatarImg = async (data: any) => {
    await setAvatar(data);
    await setstate4(false);
    toast.success("Image Upload");
  };

  const [content, setContent] = React.useState<
    Array<{
      label?: string;
      capabilities?: string;
    }>
  >(currentProduct.capabilities || []);

  type Inputs = {
    productHeading1: string;
    productHeading2: string;
    productName: string;
    id: string;
    productPara2: string;
  };

  const { loading: loading2, data: teamData, error: teamError } = useGetAllTeam();
  const [edit, { data: data2, error: err2, loading: loading3 }] =
    useEditProducts();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<Inputs>();

  const [status, setStatus] = React.useState(currentProduct.status || false);

  const onSubmit: SubmitHandler<Inputs> = (formData) => {
    const set = {
      id: currentProduct.id,
      productVideo,
      productsVideo: productVideo,
      productAvatar,
      productsAvatar: productAvatar,
      productCover: cover,
      productsCover: cover,
      productPara1,
      productsPara1: productPara1,
      productHeading: productNameHeading,
      productsHeading: productNameHeading,
      capabilities: JSON.stringify(content),
      expert: JSON.stringify(expert),
      svg,
      status,
      productName: formData.productName,
      productsName: formData.productName,
      productHeading1: formData.productHeading1,
      productsHeading1: formData.productHeading1,
      productHeading2: formData.productHeading2 || "",
      productsHeading2: formData.productHeading2 || "",
      productPara2: formData.productPara2,
      productsPara2: formData.productPara2,
    };

    edit({ variables: set });
  };

  const errorMessage = (error: any) => {
    return (
      (error.graphQLErrors && error?.graphQLErrors[0]?.message) ||
      "Ooooops something went wrong..."
    );
  };

  if (teamError) {
    toast.error(errorMessage(teamError));
  }
  if (data2) {
    router.push("/products");
  }

  const defaultName =
    currentProduct.productName || currentProduct.productsName || "";
  const defaultHeading1 =
    currentProduct.productHeading1 || currentProduct.productsHeading1 || "";
  const defaultPara2 =
    currentProduct.productPara2 || currentProduct.productsPara2 || "";

  return (
    <Section onSubmit={handleSubmit(onSubmit)}>
      <SubmitButton
        setStatus={setStatus}
        status={status}
        set
        text={"Update"}
        loading={loading3}
      />
      <div data-aos="fade-left" id="myModal" className="modal">
        <div className="modal-content">
          <div className="form">
            <div className="box">
              <div className="head">
                <h2>Edit Product </h2>
              </div>

              <div className="img">
                <div className="wrapper">
                  <label onClick={() => setstate(true)}>
                    <UplodSvg />
                  </label>

                  <div className="dp">
                    <div className="dp-wrapper">
                      <label onClick={() => setstate4(true)}>
                        <UplodSvg />
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              <div className="input-field">
                <label>Product Name</label>
                <input
                  defaultValue={defaultName}
                  id={errors.productName ? "active" : ""}
                  {...register("productName", { required: true })}
                  placeholder="Product Name"
                />
                {errors.productName && (
                  <span id="error">
                    <Danger /> <li>Product Name is required</li>
                  </span>
                )}
              </div>

              <div className="input-field">
                <label>Add Expert</label>
                {loading2 ? (
                  <div> Loading...... </div>
                ) : (
                  <NoSSR>
                    <Select
                      options={teamData?.getAllTeamMember?.map((t: any) => ({
                        value: t.id,
                        label: t.memberName,
                      }))}
                      isMulti
                      defaultValue={expert}
                      onChange={setExpert}
                    />
                  </NoSSR>
                )}
              </div>

              <div className="input-field">
                <label> Banner Paragraph</label>
                <textarea
                  defaultValue={defaultPara2}
                  id={errors.productPara2 ? "active" : ""}
                  {...register("productPara2", { required: true })}
                  placeholder="Banner Paragraph"
                />
                {errors.productPara2 && (
                  <span id="error">
                    <Danger /> <li>Value is required</li>
                  </span>
                )}
              </div>

              <div className="input-field">
                <label>Product Heading</label>
                <input
                  defaultValue={defaultHeading1}
                  id={errors.productHeading1 ? "active" : ""}
                  {...register("productHeading1", { required: true })}
                  placeholder="Product Heading"
                />
                {errors.productHeading1 && (
                  <span id="error">
                    <Danger /> <li>Heading is required</li>
                  </span>
                )}
              </div>

              <Description
                title={"Product Paragraph"}
                description={productPara1}
                setDescription={setProductPara1}
              />

              <ImageUploadLabel
                img={productAvatar}
                setImage={setAvatar}
                name={"Product Avatar (360 × 479)"}
              />

              <ImageUploadLabel
                img={cover}
                setImage={setCover}
                name={"Product Cover (486 × 242)"}
              />

              <Items
                content={content}
                setContent={setContent}
                id={"Capabilities"}
              />

              <SvgUpload svg={svg} setSvg={setSvg} />
            </div>
          </div>
        </div>
      </div>
      {state && <ImageUpload setstate={setstate} set={coverImage} />}
      {state2 && <ImageUpload setstate={setstate2} set={chImg1} />}
      {state3 && <ImageUpload setstate={setstate3} set={chImg2} />}
      {state4 && <ImageUpload setstate={setstate4} set={avatarImg} />}
    </Section>
  );
};

export default Edit;
