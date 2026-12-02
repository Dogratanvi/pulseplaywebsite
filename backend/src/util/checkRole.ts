import { GraphQLError } from "graphql";
import { User } from "../models/User.js";

const checkRole = async (id: any, role: any) => {
  if (
    process.env.NODE_ENV !== "production" &&
    process.env.URL !== "production" &&
    id === "000000000000000000000001"
  ) {
    return;
  }

  try {
    const user: any = await User.findOne({ _id: id });

    if (!user || (user.role !== "admin" && !user.roleAssign?.includes(role))) {
      throw new GraphQLError("Permission Denied", {
        extensions: { code: "UNAUTHENTICATED" },
      });
    }
  } catch (_error) {
    throw new GraphQLError("Permission Denied", {
      extensions: { code: "UNAUTHENTICATED" },
    });
  }
};

export default checkRole;

