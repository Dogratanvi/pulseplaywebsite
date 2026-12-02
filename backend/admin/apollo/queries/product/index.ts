import { gql } from "apollo-boost";

const products = `
      id
      productName
      productsName
      productCover
      productsCover
      productVideo
      productsVideo
      productHeading
      productsHeading
      productHeading1
      productsHeading1
      productHeading2
      productsHeading2
      productPara1
      productsPara1
      productPara2
      productsPara2
      productImg1
      productsImg1
      productImg2
      productsImg2
      svg
      capabilities {
        label
      }
      expert {
        value
        label
      }
      slug
      productAvatar
      productsAvatar
      status
      sort
      createdAt
      updatedAt
      updatedBy {
        member {
          memberName
        }
      }
`;

export const ALL_PRODUCTS = gql`
  query Query {
    getAllProducts {
      ${products}
    }
  }
`;

export const GET_ALL_PRODUCT = ALL_PRODUCTS;

export const ALL_SINGLE_PRODUCTS = gql`
  query Query($id: ID) {
    getSingleProducts(id: $id) {
      ${products}
    }
  }
`;

export const GET_PRODUCT_BY_ID = ALL_SINGLE_PRODUCTS;

export const ADD_PRODUCTS = gql`
  mutation Mutation(
    $productName: String
    $productsName: String
    $productCover: String
    $productsCover: String
    $productVideo: String
    $productsVideo: String
    $productHeading: String
    $productsHeading: String
    $productHeading1: String
    $productsHeading1: String
    $productHeading2: String
    $productsHeading2: String
    $productPara1: String
    $productsPara1: String
    $productPara2: String
    $productsPara2: String
    $capabilities: String
    $productImg1: String
    $productsImg1: String
    $productImg2: String
    $productsImg2: String
    $expert: String
    $productAvatar: String
    $productsAvatar: String
    $svg: String
  ) {
    addProducts(
      svg: $svg
      productName: $productName
      productsName: $productsName
      productCover: $productCover
      productsCover: $productsCover
      productVideo: $productVideo
      productsVideo: $productsVideo
      productHeading: $productHeading
      productsHeading: $productsHeading
      productHeading1: $productHeading1
      productsHeading1: $productsHeading1
      productHeading2: $productHeading2
      productsHeading2: $productsHeading2
      productPara1: $productPara1
      productsPara1: $productsPara1
      productPara2: $productPara2
      productsPara2: $productsPara2
      capabilities: $capabilities
      productImg1: $productImg1
      productsImg1: $productsImg1
      productImg2: $productImg2
      productsImg2: $productsImg2
      expert: $expert
      productAvatar: $productAvatar
      productsAvatar: $productsAvatar
    ) {
      ${products}
    }
  }
`;

export const ADD_PRODUCT = ADD_PRODUCTS;

export const EDIT_PRODUCTS = gql`
  mutation Mutation(
    $productName: String
    $productsName: String
    $productCover: String
    $productsCover: String
    $productVideo: String
    $productsVideo: String
    $productHeading: String
    $productsHeading: String
    $productHeading1: String
    $productsHeading1: String
    $productHeading2: String
    $productsHeading2: String
    $productPara1: String
    $productsPara1: String
    $productPara2: String
    $productsPara2: String
    $capabilities: String
    $productImg1: String
    $productsImg1: String
    $productImg2: String
    $productsImg2: String
    $expert: String
    $id: ID
    $productAvatar: String
    $productsAvatar: String
    $svg: String
    $status: Boolean
  ) {
    editProducts(
      svg: $svg
      productName: $productName
      productsName: $productsName
      productCover: $productCover
      productsCover: $productsCover
      productVideo: $productVideo
      productsVideo: $productsVideo
      productHeading: $productHeading
      productsHeading: $productsHeading
      productHeading1: $productHeading1
      productsHeading1: $productsHeading1
      productHeading2: $productHeading2
      productsHeading2: $productsHeading2
      productPara1: $productPara1
      productsPara1: $productsPara1
      productPara2: $productPara2
      productsPara2: $productsPara2
      capabilities: $capabilities
      productImg1: $productImg1
      productsImg1: $productsImg1
      productImg2: $productImg2
      productsImg2: $productsImg2
      expert: $expert
      id: $id
      productAvatar: $productAvatar
      productsAvatar: $productsAvatar
      status: $status
    ) {
      ${products}
    }
  }
`;

export const EDIT_PRODUCT = EDIT_PRODUCTS;

export const SORT_PRODUCTS = gql`
  mutation Mutation($sort: String) {
    sortProducts(sort: $sort) {
      ${products}
    }
  }
`;

export const GET_PRODUCTS_SEO = gql`
  query GetProductsSeo($id: ID) {
    getProductsSeo(id: $id) {
      metaDescription
      metaTitle
      keyword
    }
  }
`;

export const EDIT_PRODUCTS_SEO = gql`
  mutation Mutation(
    $metaDescription: String
    $metaTitle: String
    $keyword: String
    $id: ID
  ) {
    editProductsSeo(
      metaDescription: $metaDescription
      metaTitle: $metaTitle
      keyword: $keyword
      id: $id
    ) {
      metaDescription
      metaTitle
      keyword
    }
  }
`;
