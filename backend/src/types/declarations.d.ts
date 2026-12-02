declare module "graphql-upload/GraphQLUpload.mjs" {
  import { GraphQLScalarType } from "graphql";
  const GraphQLUpload: GraphQLScalarType;
  export default GraphQLUpload;
}

declare module "graphql-upload/graphqlUploadExpress.mjs" {
  import { RequestHandler } from "express";
  const graphqlUploadExpress: (options?: {
    maxFileSize?: number;
    maxFiles?: number;
    maxFieldSize?: number;
  }) => RequestHandler;
  export default graphqlUploadExpress;
}

