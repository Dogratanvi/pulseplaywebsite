import { Notification } from "../../models/notification.js";
import { Blog } from "../../models/blog.js";
import { News } from "../../models/news.js";
import { Resources } from "../../models/resources.js";
import { Services } from "../../models/service.js";
import { Solutions } from "../../models/solutions.js";
import { TeamMember } from "../../models/teamMember.js";
import { Work } from "../../models/work.js";

import otpGenerator from "otp-generator";

// @ts-ignore
import { v4 as uuidv4 } from "uuid";
import { LoginSession } from "../../models/LoginSession.js";

import getDescriptorsFromDB from "../../util/getDescriptorsFromDB.js";
import generateOpt from "../../util/generateOpt.js";
import { FaceModel } from "../../models/Face.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { UserInputError } from "../../util/graphqlErrors.js";

import { User } from "../../models/User.js";
import checkAuth from "../../util/checkAuth.js";

import fs from "node:fs";
import { createSpacesClient, uploadToS3 } from "../../util/s3Upload.js";
import { Image } from "../../models/Image.js";
import moment from "moment";

function generateToken(user: any) {
  return jwt.sign(
    {
      id: user._id,
    },
    `"sddsdds"`,
    { expiresIn: "1555555555555555555555555555555555555555555555555555h" },
  );
}
const isLocalDev = () =>
  process.env.NODE_ENV !== "production" && process.env.URL !== "production";

const createLoginOtp = () =>
  isLocalDev()
    ? process.env.LOCAL_DEV_OTP || "123456"
    : otpGenerator.generate(6, {
        upperCaseAlphabets: false,
        specialChars: false,
      });

const LOCAL_DEV_TEMP_TOKEN = "local-dev-temp-token";
const LOCAL_DEV_USER = {
  id: "000000000000000000000001",
  _id: "000000000000000000000001",
  username: process.env.LOCAL_DEV_USERNAME || "localadmin",
  email: process.env.LOCAL_DEV_EMAIL || "local@pulseplaydigital.com",
  password: process.env.LOCAL_DEV_PASSWORD || "local1234",
  role: "admin",
  assignRole: [] as string[],
};

const s3Client = createSpacesClient();
const adminResolvers = {
  Query: {
    async getUser(_: any, {}, context: any) {
      const { id } = checkAuth(context);

      if (isLocalDev() && id === LOCAL_DEV_USER.id) {
        return {
          id: LOCAL_DEV_USER.id,
          role: LOCAL_DEV_USER.role,
          deviceId: "local-dev",
          email: LOCAL_DEV_USER.email,
          avatar: "",
          username: `${LOCAL_DEV_USER.username} - (Local Dev)`,
          assignRole: LOCAL_DEV_USER.assignRole,
        };
      }

      try {
        const authHeader = context.req.headers.authorization;

        const user: any = await User.findOne({ _id: id }).populate("member");

        const session = await LoginSession.findOne({
          logout: false,
          token: authHeader,
        });

        if (!session) {
          return new UserInputError("Session Expired");
        }

        const data = {
          id: user.id,
          role: user.role,
          deviceId: session?.deviceId,
          email: user?.member?.email,
          avatar: user?.member?.memberCover,
          username: `${user?.member?.memberName} - (${user?.member?.memberDesignation})`,
          assignRole: user.assignRole,
        };

        console.log(data.username, moment().format("MMMM Do YYYY, h:mm:ss a"));

        return data;
      } catch (error) {
        console.warn(error);
      }
    },

    async checkOtpToken(_: any, { tempToken }: any, context: any) {
      try {
        if (isLocalDev() && tempToken === LOCAL_DEV_TEMP_TOKEN) {
          return {
            id: LOCAL_DEV_USER.id,
            username: LOCAL_DEV_USER.username,
            email: LOCAL_DEV_USER.email,
            tempToken: LOCAL_DEV_TEMP_TOKEN,
          };
        }

        const data = await User.findOne({ tempToken });
        if (!data) {
          return new UserInputError("InValid Token");
        }
        return data;
      } catch (error) {
        console.warn(error);
      }
    },

    async userLogout(_: any, {}, context: any) {
      const { id } = checkAuth(context);

      try {
        const authHeader = context.req.headers.authorization;

        const user: any = await User.findOne({ id });

        const something = await LoginSession.findOneAndUpdate(
          { user: user?.id, logout: false, token: authHeader },
          {
            $set: {
              logout: true,
            },
          },
          { new: true, upsert: true },
        ).exec();

        // if (!session) {
        //   return new UserInputError("Session Expired");
        // }
        return user;
      } catch (error) {
        console.warn(error);
      }
    },

    async getUserSession(_: any, {}, context: any) {
      const { id } = checkAuth(context);

      try {
        const session = await LoginSession.find({
          user: id,
        }).sort({ createdAt: -1 });

        return session;
      } catch (error) {
        console.warn(error);
      }
    },

    async getDashBoardList(_: any, {}, context: any) {
      const { id } = checkAuth(context);

      try {
        const { id } = checkAuth(context);
        const set = await Work.find({});
        const services = await Services.find({});
        const solutions = await Solutions.find({});
        const blog = await Blog.find({});
        const resources = await Resources.find({});
        const member = await TeamMember.find({ status: true });
        const news = await News.find({});
        const data = {
          Work: set.length,
          Services: services.length,
          Solutions: solutions.length,
          Blog: blog.length,
          News: news.length,
          Resources: resources.length,
          Members: member.length,
        };

        return data;
      } catch (error) {
        console.warn(error);
      }
    },

    async getAllNotifications(_: any, {}, context: any) {
      const { id } = checkAuth(context);

      try {
        const data = await Notification.find({}).sort({ createdAt: -1 });

        return data;
      } catch (error) {
        console.warn(error);
      }
    },
    getAllImages: async (parent: any, {}: any) => {
      try {
        const set = await Image.find({}).sort({ createdAt: -1 });
        return set;
      } catch (error) {
        console.warn(error);
      }
    },
  },

  Mutation: {
    async forceUserLogout(_: any, { id: userid }: any, context: any) {
      const { id } = checkAuth(context);

      try {
        const something = await LoginSession.findOneAndUpdate(
          { _id: userid },
          {
            $set: {
              logout: true,
            },
          },
          { new: true, upsert: true },
        ).exec();

        // if (!session) {
        //   return new UserInputError("Session Expired");
        // }
        return something;
      } catch (error) {
        console.warn(error);
      }
    },

    async addUserToken(_: any, { token }: any, context: any) {
      const { id } = checkAuth(context);

      try {
        const set = { deviceToken: token };
        const something = await LoginSession.findOneAndUpdate(
          { _id: id },
          {
            $push: {
              token: set,
            },
          },
          { new: true, upsert: true },
        ).exec();

        // if (!session) {
        //   return new UserInputError("Session Expired");
        // }

        return something;
      } catch (error) {
        console.warn(error);
      }
    },
    async login(_: any, { username, password }: any) {
      try {
        const cleanUsername = (username || "").trim().toLowerCase();

        if (
          isLocalDev() &&
          (cleanUsername === LOCAL_DEV_USER.username.toLowerCase() ||
            cleanUsername === LOCAL_DEV_USER.email.toLowerCase())
        ) {
          if (password !== LOCAL_DEV_USER.password) {
            throw new UserInputError("Wrong credentials");
          }
          const otp = createLoginOtp();
          await generateOpt({ user: LOCAL_DEV_USER, otp });
          return {
            id: LOCAL_DEV_USER.id,
            username: LOCAL_DEV_USER.username,
            email: LOCAL_DEV_USER.email,
            tempToken: LOCAL_DEV_TEMP_TOKEN,
            otp,
          };
        }

        const list = await User.find({}).populate("member");

        const map = list.map((set: any) => ({
          id: set.id,
          username: set.username,
          email: set.member?.email || set.email,
          email2: set.member?.memberPersonalEmail,
          password: set.password,
          phone: set.member?.memberPhone,
        }));

        const user = map.find((t: any) => {
          const uName = (t.username || "").trim().toLowerCase();
          const email1 = (t.email || "").trim().toLowerCase();
          const email2 = (t.email2 || "").trim().toLowerCase();
          return (
            (uName && uName === cleanUsername) ||
            (email1 && email1 === cleanUsername) ||
            (email2 && email2 === cleanUsername)
          );
        });

        // wrong username
        if (!user) {
          throw new UserInputError("User not found");
        }

        // wrong password
        const match = await bcrypt.compare(password, user.password);
        if (!match) {
          throw new UserInputError("Wrong credentials");
        }

        const otp = createLoginOtp();

        const something = await User.findOneAndUpdate(
          { _id: user.id },
          {
            $set: {
              tempToken: uuidv4(),
              otp: otp,
            },
          },
          { new: true, upsert: true },
        ).exec();

        try {
          await generateOpt({ user, otp });
        } catch (mailErr) {
          console.warn("Failed to generate/send OTP:", mailErr);
        }

        return something;
      } catch (error) {
        console.warn("Error in login:", error);
        throw error;
      }
    },

    async loginFace(_: any, { file }: any) {
      try {
        const { stream, filename, mimetype, encoding, createReadStream } =
          await file;

        const date = moment().format("YYYYMMDD");
        const randomString = Math.random().toString(36).substring(2, 7);

        const newFilename = `${date}-${randomString}`;

        const Body = createReadStream();

        try {
          // // This is purely for demonstration purposes and will overwrite the
          // // local-file-output.txt in the current working directory on EACH upload.
          // const out = require("fs").createWriteStream(`public/${filename}`);
          // stream.pipe(out);

          const params = {
            Bucket: "pulseplaydigital",
            Key: newFilename,
            Body,
            ACL: "public-read",
            ContentType: mimetype,
          };
          const data1 = await uploadToS3(s3Client, params);
          const { Location } = data1;
          console.log(Location);

          let result = await getDescriptorsFromDB(
            `https://pulseplaydigital.sgp1.digitaloceanspaces.com/${newFilename}`,
          );

          console.log(result[0]._label, result);

          if (result.length === 0) {
            return new UserInputError("Fail to find User");
          }
          if (result.length > 1) {
            return new UserInputError("Dont use Multiple face");
          }

          if (result.length === 1) {
            if (result[0]._label === "unknown") {
              return new UserInputError("Fail to find User");
            } else {
              const face: any = await FaceModel.findOne({ label: result[0].label });

              const usess: any = await User.findOne({ _id: face?.userID });
              const otp = createLoginOtp();

              const something: any = await User.findOneAndUpdate(
                { _id: usess.id },
                {
                  $set: {
                    tempToken: uuidv4(),
                    otp: otp,
                  },
                },
                { new: true, upsert: true },
              )
                .populate("member")
                .exec();

              const user = {
                email: something.member?.memberPersonalEmail || something.email,
                email2: something.member?.email,
                phone: something.member?.memberPhone,
              };

              try {
                await generateOpt({ user, otp });
              } catch (mailErr) {
                console.warn("Failed to generate/send OTP:", mailErr);
              }

              return {
                name: something.member?.memberName || something.username,
                token: something.tempToken,
              };
            }
          }

          // const set = await images.save();
          // return set;
        } catch (error) {
          console.warn(error);
        }
      } catch (error) {
        console.warn(error);
      }
    },

    async confirmOtp(
      _: any,
      {
        otp,
        deviceOs,
        deviceVersion,
        deviceBrowser,
        latitude,
        longitude,
        region,
        timezone,
        deviceId,
        city,
        tempToken,
        ipAddress,
      }: any,
    ) {
      try {
        if (isLocalDev() && tempToken === LOCAL_DEV_TEMP_TOKEN) {
          const expectedOtp = createLoginOtp();
          if (otp !== expectedOtp) {
            return new UserInputError("Wrong Otp");
          }
          const token = generateToken(LOCAL_DEV_USER);
          return {
            ...LOCAL_DEV_USER,
            token,
            deviceId: deviceId || "local-dev",
          };
        }

        const user: any = await User.findOne({ tempToken });

        if (!user || user.otp !== otp) {
          return new UserInputError("Wrong Otp");
        }

        const token = generateToken(user);
        const newSession = new LoginSession({
          deviceOs,
          deviceVersion,
          deviceBrowser,
          latitude,
          longitude,
          region,
          timezone,
          deviceId,
          city,
          ipAddress,
          token: `Bearer ${token}`,
          user: user._id,
        });
        const session = await newSession.save();

        const something = await User.findOneAndUpdate(
          { _id: user._id },
          {
            $set: {
              otp: null,
              tempToken: null,
            },
          },
          { new: true, upsert: true },
        ).exec();

        return {
          ...user._doc,
          token,
          deviceId,
        };
      } catch (error) {
        console.warn(error);
      }
    },
    singleUpload: async (parent: any, { file, fileName, altname }: any) => {
      const arr: any = [];

      const { stream, filename, mimetype, encoding, createReadStream } =
        await file;

      const date = moment().format("YYYYMMDD");
      const randomString = Math.random().toString(36).substring(2, 7);
      const cleanFileName = fileName.toLowerCase().replace(/[^a-z0-9]/g, "-");
      const newFilename = `${date}-${randomString}-${cleanFileName}`;

      const Body = createReadStream();

      try {
        const params = {
          Bucket: "pulseplaydigital",
          Key: newFilename,
          Body,
          ACL: "public-read",
          ContentType: mimetype,
        };
        const data1 = await uploadToS3(s3Client, params);
        const { Location } = data1;

        const data = {
          imgUrl: `/${newFilename}`,
        };
        const images = new Image({
          imgName: newFilename,
          imgUrl: `/${newFilename}`,
          imgAlt: newFilename,
          createdAt: new Date().toISOString(),
        });
        const set = await images.save();
        return set;
      } catch (error) {
        console.warn(error);
      }
    },

    pdfUpload: async (parent: any, { file }: any) => {
      const arr: any = [];

      const { stream, filename, mimetype, encoding, createReadStream } =
        await file;

      const date = moment().format("YYYYMMDD");
      const randomString = Math.random().toString(36).substring(2, 7);

      const Body = createReadStream();

      try {
        const stream = createReadStream();
        const date = moment().format("YYYYMMDD");
        const randomString = Math.random().toString(36).substring(2, 7);
        const cleanFileName = filename.toLowerCase().replace(/[^a-z0-9]/g, "-");
        const newFilename = `${date}-${randomString}-${cleanFileName}`;
        const params = {
          Bucket: "pulseplaydigital",
          Key: newFilename,
          Body,
          ACL: "public-read",
          ContentType: mimetype,
        };
        const data1 = await uploadToS3(s3Client, params);
        const { Location } = data1;
        const data = {
          imgUrl: `/${newFilename}`,
        };

        return data;

        return data;
      } catch (error) {
        console.warn(error);
      }
    },

    videoUpload: async (parent: any, { file, fileName, altname }: any) => {
      const arr: any = [];

      const { stream, filename, mimetype, encoding, createReadStream } =
        await file;

      const date = moment().format("YYYYMMDD");
      const randomString = Math.random().toString(36).substring(2, 7);
      const cleanFileName = fileName.toLowerCase().replace(/[^a-z0-9]/g, "-");
      const newFilename = `${date}-${randomString}-${cleanFileName}`;

      const Body = createReadStream();

      try {
        const stream = createReadStream();
        const out = fs.createWriteStream(
          `public/${newFilename}.mp4`,
        );
        stream.pipe(out);
        const data = {
          vedioUrl: newFilename,
        };

        return data;
      } catch (error) {
        console.warn(error);
      }
    },

    editorUpload: async (parent: any, { file, fileName, altname }: any) => {
      const arr: any = [];

      const { stream, filename, mimetype, encoding, createReadStream } =
        await file;

      const Body = createReadStream();

      try {
        const stream = createReadStream();

        const params = {
          Bucket: "pulseplaydigital",
          Key: filename,
          Body,
          ACL: "public-read",
          ContentType: mimetype,
        };
        const data1 = await uploadToS3(s3Client, params);
        const { Location } = data1;
        const data = {
          imgUrl: `/${filename}`,
        };

        return data;
      } catch (error) {
        console.warn(error);
      }
    },
  },
};
export { adminResolvers };
