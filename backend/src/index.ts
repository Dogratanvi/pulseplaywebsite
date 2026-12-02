
import "dotenv/config";

import express from "express";
import http from "node:http";
import path from "node:path";
import cors from "cors";
import helmet from "helmet";
import graphqlUploadExpress from "graphql-upload/graphqlUploadExpress.mjs";

import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express4";
import { ApolloServerPluginDrainHttpServer } from "@apollo/server/plugin/drainHttpServer";

import connectDB from "./config/database.js";
import typeDefs from "./graphql/typeDefs/index.js";
import resolvers from "./graphql/resolvers/index.js";

const PORT = Number(process.env.PORT) || 4000;

const FRONTEND_URL =
  process.env.FRONTEND_URL || "http://localhost:3001";

const corsOptions = {
  origin: [
    FRONTEND_URL,
    "http://localhost:3000",
    "http://localhost:3001",
    "https://studio.apollographql.com",
  ],
  credentials: true,
  methods: ["GET", "POST", "OPTIONS"],
  allowedHeaders: [
    "Content-Type",
    "Authorization",
    "apollo-require-preflight",
  ],
};

const startServer = async (): Promise<void> => {
  try {
    // 1. Connect MongoDB
    await connectDB();

    // 2. Create Express application
    const app = express();
    const httpServer = http.createServer(app);

    // 3. Security and middleware
    app.use(helmet({ contentSecurityPolicy: false }));
    app.use(cors(corsOptions));

    app.use(express.json({ limit: "50mb" }));
    app.use(
      express.urlencoded({
        limit: "50mb",
        extended: true,
        parameterLimit: 50000,
      })
    );

    // 4. Static files
    app.use("/assert", express.static(path.resolve("public")));

    // 5. Health check
    app.get("/health", (_req, res) => {
      res.status(200).json({
        success: true,
        message: "PulsePlay backend is running",
      });
    });

    // 6. Apollo Server
    const apolloServer = new ApolloServer({
      typeDefs,
      resolvers,
      csrfPrevention: false,
      plugins: [
        ApolloServerPluginDrainHttpServer({ httpServer }),
      ],
    });

    await apolloServer.start();

    // 7. GraphQL endpoint
    app.use(
      "/graphql",
      graphqlUploadExpress({
        maxFileSize: 50 * 1024 * 1024,
        maxFiles: 10,
      }),
      expressMiddleware(apolloServer, {
        context: async ({ req }) => ({ req }),
      })
    );

    // 8. Start server
    await new Promise<void>((resolve) => {
      httpServer.listen(PORT, resolve);
    });

    console.log(`Backend running: http://localhost:${PORT}`);
    console.log(`GraphQL API: http://localhost:${PORT}/graphql`);

  } catch (error) {
    console.error("Backend startup failed:", error);
    process.exit(1);
  }
};

startServer();
