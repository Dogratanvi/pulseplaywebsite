import { NewsLetter } from "../../models/NewsLetter.js";

import { DeviceInfo } from "../../models/deviceInfo.js";
import checkAuth from "../../util/checkAuth.js";
import slugify from "slugify";

import moment from "moment";

const newsLetterResolvers = {
  Query: {
    async getAllNewsLetter(_: any, { data }: any, context: any) {
      try {
        return NewsLetter.find({}).sort({
          createdAt: -1,
        });
      } catch (error) {
        console.warn(error);
      }
    },
  },
};

export { newsLetterResolvers };
