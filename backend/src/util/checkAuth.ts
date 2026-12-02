import { GraphQLError } from "graphql";
import jwt from "jsonwebtoken";

const checkAuth = (context: any) => {
  const authHeader = context?.req?.headers?.authorization;

  if (authHeader) {
    const token = authHeader.split("Bearer ")[1];
    if (token) {
      try {
        const user = jwt.verify(token, `"sddsdds"`);
        return user as any;
      } catch (_err) {
        throw new GraphQLError("Invalid/Expired token", {
          extensions: { code: "UNAUTHENTICATED" },
        });
      }
    }
    throw new Error(`Authentication token must be 'Bearer [token]'`);
  }
  throw new Error(`Permission Denied`);
};

export default checkAuth;

