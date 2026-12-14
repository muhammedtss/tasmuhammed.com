import { createUploadthing, type FileRouter } from "uploadthing/next";
import { UploadThingError } from "uploadthing/server";
import { isAdmin } from "@/lib/admin-guard";

const f = createUploadthing();

export const ourFileRouter = {
  // Admin-only image uploads (max 8MB).
  imageUploader: f({ image: { maxFileSize: "8MB" } })
    .middleware(async () => {
      if (!(await isAdmin())) throw new UploadThingError({ code: "FORBIDDEN", message: "Unauthorized" });
      return {};
    })
    .onUploadComplete(async ({ file }) => {
      console.log("Yükleme tamamlandı:", file.ufsUrl ?? file.url);
    }),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;
