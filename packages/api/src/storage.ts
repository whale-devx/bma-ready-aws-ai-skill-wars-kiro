import { ListObjectsV2Command, S3Client } from "@aws-sdk/client-s3";

export const uploadsBucket = "uploads";
export const smokePrefix = "_bma-ready/smoke/";

let client: S3Client | undefined;

export function getStorage(): S3Client {
  if (client) return client;

  const {
    AWS_ENDPOINT_URL_S3: endpoint,
    AWS_REGION: region,
    AWS_ACCESS_KEY_ID: accessKeyId,
    AWS_SECRET_ACCESS_KEY: secretAccessKey,
  } = process.env;
  if (!endpoint || !region || !accessKeyId || !secretAccessKey) {
    throw new Error("Storage is not configured");
  }

  client = new S3Client({
    endpoint,
    region,
    credentials: { accessKeyId, secretAccessKey },
    forcePathStyle: true,
    maxAttempts: 1,
  });
  return client;
}

/** Read-only connectivity check. Resolves when the bucket is reachable. */
export async function checkStorage(): Promise<void> {
  await getStorage().send(
    new ListObjectsV2Command({ Bucket: uploadsBucket, Prefix: smokePrefix, MaxKeys: 1 }),
    { abortSignal: AbortSignal.timeout(6000) },
  );
}
