import { adminResolvers } from "./admin.js";
import { DeivceInfoResolvers } from "./deviceInfo.js";
import { teamMemberResolvers } from "./teamMember.js";
import GraphQLUpload from "graphql-upload/GraphQLUpload.mjs";
import { teamCategoryResolvers } from "./teamCategory.js";
import { carrerResolvers } from "./carrer.js";
import { servicesResolvers } from "./services.js";
import { solutionsResolvers } from "./solutions.js";
import { blogResolvers } from "./blog.js";
import { clientsResolvers } from "./clients.js";
import { tagResolvers } from "./tagImage.js";
import { websiteResolvers } from "./user.js";
import { capabilitiesResolvers } from "./capabilities.js";
import { careerFormResolvers } from "./careerForm.js";
import { contactusResolvers } from "./contactus.js";
import { resourcesResolvers } from "./resources.js";
import { newsResolvers } from "./News.js";
import { newsLetterResolvers } from "./newsLetter.js";
import { roleResolvers } from "./role.js";
import { aboutusResolvers } from "./AboutUs.js";
import { seoResolvers } from "./seo.js";
import { HomeResolvers } from "./Home.js";
import { openAiResolver } from "./openAi.js";
import { awardsResolvers } from "./Awards.js";
import { adviserResolvers } from "./Adviser.js";
import { productResolvers } from "./product.js";
export default {
  Upload: GraphQLUpload,

  Query: {
    ...adminResolvers.Query,
    ...DeivceInfoResolvers.Query,
    ...teamMemberResolvers.Query,
    ...teamCategoryResolvers.Query,
    ...carrerResolvers.Query,
    ...servicesResolvers.Query,
    ...blogResolvers.Query,
    ...solutionsResolvers.Query,
    ...clientsResolvers.Query,
    ...tagResolvers.Query,
    ...websiteResolvers.Query,
    ...capabilitiesResolvers.Query,
    ...careerFormResolvers.Query,
    ...contactusResolvers.Query,
    ...resourcesResolvers.Query,
    ...newsResolvers.Query,
    ...newsLetterResolvers.Query,
    ...roleResolvers.Query,
    ...aboutusResolvers.Query,
    ...seoResolvers.Query,
    ...HomeResolvers.Query,
    ...awardsResolvers.Query,
    ...adviserResolvers.Query,
    ...productResolvers.Query,
  },
  Mutation: {
    ...adminResolvers.Mutation,
    ...teamMemberResolvers.Mutation,
    ...teamCategoryResolvers.Mutation,
    ...carrerResolvers.Mutation,
    ...servicesResolvers.Mutation,
    ...blogResolvers.Mutation,
    ...solutionsResolvers.Mutation,
    ...clientsResolvers.Mutation,
    ...tagResolvers.Mutation,
    ...capabilitiesResolvers.Mutation,
    ...careerFormResolvers.Mutation,
    ...contactusResolvers.Mutation,
    ...resourcesResolvers.Mutation,
    ...newsResolvers.Mutation,
    ...roleResolvers.Mutation,
    ...aboutusResolvers.Mutation,
    ...seoResolvers.Mutation,
    ...HomeResolvers.Mutation,
    ...openAiResolver.Mutation,
    ...awardsResolvers.Mutation,
    ...adviserResolvers.Mutation,
    ...productResolvers.Mutation,
  },
};
