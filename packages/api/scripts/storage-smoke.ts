import { randomUUID } from "node:crypto";
import { DeleteObjectCommand, GetObjectCommand, PutObjectCommand } from "@aws-sdk/client-s3";
import { getStorage, smokePrefix, uploadsBucket } from "../src/storage";

const timeout = () => ({ abortSignal: AbortSignal.timeout(6000) });

const Key = `${smokePrefix}${randomUUID()}.txt`;
const expected = Buffer.from(`bma-smoke ${randomUUID()}`);

try {
  const storage = getStorage();

  try {
    await storage.send(
      new PutObjectCommand({
        Bucket: uploadsBucket,
        Key,
        Body: expected,
        ContentType: "text/plain",
      }),
      timeout(),
    );

    const res = await storage.send(new GetObjectCommand({ Bucket: uploadsBucket, Key }), timeout());
    const actual = Buffer.from((await res.Body?.transformToByteArray()) ?? []);
    if (!actual.equals(expected)) throw new Error("mismatch");
  } finally {
    await storage.send(new DeleteObjectCommand({ Bucket: uploadsBucket, Key }), timeout());
  }

  console.log("Storage smoke test passed");
} catch {
  console.error("Storage smoke test failed");
  process.exitCode = 1;
}
