import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import fs from "node:fs";
import path from "node:path";

export interface S3UploadParams {
  Bucket: string;
  Key: string;
  Body: any;
  ACL?: any;
  ContentType?: string;
}

const streamToBuffer = async (stream: any): Promise<Buffer> => {
  if (Buffer.isBuffer(stream)) return stream;
  const chunks: Buffer[] = [];
  for await (const chunk of stream) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  return Buffer.concat(chunks);
};

export const createSpacesClient = () => {
  const endpoint = process.env.DO_SPACES_ENDPOINT || "sgp1.digitaloceanspaces.com";
  const normalizedEndpoint = endpoint.startsWith("http")
    ? endpoint
    : `https://${endpoint}`;

  return new S3Client({
    endpoint: normalizedEndpoint,
    region: "sgp1",
    credentials: {
      accessKeyId: process.env.DO_SPACES_KEY || "",
      secretAccessKey: process.env.DO_SPACES_SECRET || "",
    },
  });
};

export const createAwsS3Client = () => {
  return new S3Client({
    region: process.env.AWS_REGION || "ap-south-1",
    credentials: {
      accessKeyId: process.env.AWS_ACCESS_KEY_ID || "",
      secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || "",
    },
  });
};

export const uploadToS3 = async (
  client: S3Client,
  params: S3UploadParams
): Promise<{ Location: string }> => {
  const bodyBuffer = await streamToBuffer(params.Body);

  const isLocalFallback =
    process.env.NODE_ENV !== "production" &&
    process.env.URL !== "production" &&
    (!process.env.DO_SPACES_KEY ||
      process.env.DO_SPACES_KEY === "YOUR_NEW_SPACES_KEY");

  if (isLocalFallback) {
    const publicDir = path.resolve("public");
    fs.mkdirSync(publicDir, { recursive: true });
    const safeKey = path.basename(params.Key);
    fs.writeFileSync(path.join(publicDir, safeKey), bodyBuffer);
    return { Location: `/assert/${safeKey}` };
  }

  await client.send(
    new PutObjectCommand({
      Bucket: params.Bucket,
      Key: params.Key,
      Body: bodyBuffer,
      ACL: params.ACL || "public-read",
      ContentType: params.ContentType,
    })
  );

  const endpoint = process.env.DO_SPACES_ENDPOINT || "sgp1.digitaloceanspaces.com";
  const location = `https://${params.Bucket}.${endpoint}/${params.Key}`;
  return { Location: location };
};

