import React from "react";
import { Section } from "@components/clients/editItems/Style";
import { useRouter } from "next/router";
import ImageUpload from "@components/List/ImageUpload";
import dynamic from "next/dynamic";
const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });

import { useMutation, gql } from "@apollo/client";
import Image from "next/image";
import { toast } from "react-toastify";
import Switch from "@mui/material/Switch";
import Video from "@components/List/video";
import SvgUpload from "@components/List/SvgUpload";
import {
  useAddProducts,
  useGetAllTeam,
  useGetAllCategory,
} from "@apolloo/actions";
import Items from "@components/List/Items";
import { useForm, SubmitHandler } from "react-hook-form";
import Description from "@components/List/Description";
import UplodSvg from "@components/svg/UplodSvg";
import Danger from "@components/svg/Danger";
import Select from "react-select";
interface Img {
  img: string;
}
import NoSSR from "react-no-ssr";
import ImageLayout from "@Image";
import { SubmitButton } from "@components/List/SubmitButton";
import ImageUploadLabel from "@components/List/ImageUploadLabel";

const Add = () => {
  const modules = {
    toolbar: [[{ header: [1, 2, false] }]],
  };
  const [state, setstate] = React.useState(false);
  const [state2, setstate2] = React.useState(false);
  const [state3, setstate3] = React.useState(false);
  const [state4, setstate4] = React.useState(false);
  const [cover, setCover] = React.useState("");
  const [productAvatar, setAvatar] = React.useState("");
  const router = useRouter();
  const [productNameHeading, setProductNameHeading] = React.useState("");
  const [productPara1, setProductPara1] = React.useState("");
  const [productImg1, setProductImg1] = React.useState("");
  const [productImg2, setProductImg2] = React.useState("");
  const [productPara2, setProductPara2] = React.useState("");
  const [productVideo, setProductVideo] = React.useState<any>(null);
  const [expert, setExpert] = React.useState<any>(null);
  const [svg, setSvg] = React.useState<any>(null);

  const coverImage = async (data: any) => {
    await setCover(data);
    await setstate(false);
  };
  const chImg1 = async (data: any) => {
    await setProductImg1(data);
    await setstate2(false);
  };

  const chImg2 = async (data: any) => {
    await setProductImg2(data);
    await setstate3(false);
  };
  const avatarImg = async (data: any) => {
    await setAvatar(data);
    await setstate4(false);
  };

  const [active, setActive] = React.useState(true);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setActive(event.target.checked);
  };
  const [content, setContent] = React.useState<
    Array<{
      label: string;
    }>
  >([]);

  type Inputs = {
    productName: string;
    productHeading1: string;
    productHeading2: string;
    productPara2: string;
  };

  const { loading: loading2, data, error } = useGetAllTeam();
  const [add, { data: data2, error: err2, loading: loading3 }] =
    useAddProducts();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<Inputs>();

  const onSubmit: SubmitHandler<Inputs> = (formData) => {
    if (cover === "") {
      toast.error("Upload Image");
    } else if (productAvatar === "") {
      toast.error("Upload Product Avatar");
    } else {
      const set = {
        productVideo,
        productAvatar,
        productsAvatar: productAvatar,
        productCover: cover,
        productsCover: cover,
        productImg1,
        productsImg1: productImg1,
        productImg2,
        productsImg2: productImg2,
        productPara2: formData.productPara2,
        productsPara2: formData.productPara2,
        productPara1,
        productsPara1: productPara1,
        productHeading: productNameHeading,
        productsHeading: productNameHeading,
        productHeading1: formData.productHeading1,
        productsHeading1: formData.productHeading1,
        productHeading2: formData.productHeading2 || "",
        productsHeading2: formData.productHeading2 || "",
        productName: formData.productName,
        productsName: formData.productName,
        capabilities: JSON.stringify(content),
        expert: JSON.stringify(expert),
        svg,
      };
      add({ variables: set });
      console.log(set);
    }
  };

  const errorMessage = (error: any) => {
    return (
      (error.graphQLErrors && error?.graphQLErrors[0]?.message) ||
      "Ooooops something went wrong..."
    );
  };

  if (error) {
    toast.error(errorMessage(error));
  }

  console.log(data2);
  if (data2) {
    router.push("/products");
  }

  return (
    <Section onSubmit={handleSubmit(onSubmit)}>
      <SubmitButton set text={"add"} loading={loading3} />
      <div data-aos="fade-left" id="myModal" className="modal">
        <div className="modal-content">
          <div className="form">
            <div className="box">
              <div className="head">
                <h2>Add Product</h2>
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

              {/* register your input into the hook by invoking the "register" function */}
              <div className="input-field">
                <label>Product Name</label>
                <input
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
                      options={data?.getAllTeamMember?.map((t: any) => ({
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
                <label> Product Heading</label>
                <input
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

export default Add;
