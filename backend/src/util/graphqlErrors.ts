import { GraphQLError } from "graphql";

export class UserInputError extends GraphQLError {
  constructor(message: string, extensions?: Record<string, any>) {
    super(message, {
      extensions: { code: "BAD_USER_INPUT", ...extensions },
    });
  }
}

export class AuthenticationError extends GraphQLError {
  constructor(message: string, extensions?: Record<string, any>) {
    super(message, {
      extensions: { code: "UNAUTHENTICATED", ...extensions },
    });
  }
}

