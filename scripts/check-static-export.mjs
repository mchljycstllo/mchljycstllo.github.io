import { readdir, readFile, rm } from "node:fs/promises";
import { join, relative } from "node:path";

const exportDir = "out";
const resumeDir = join(exportDir, "resume");
const approvedFilename = "Michael-Jay-Castillo-Resume.pdf";

const sitemap = await readFile(join(exportDir, "sitemap.xml"), "utf8");
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)];
if (urls.length === 0) {
  throw new Error("The static export is missing its sitemap URLs.");
}

const resumePublished = urls.some(
  ([, url]) => new URL(url).pathname === "/resume/",
);
if (!resumePublished) {
  // Next exports bodies for these 404 responses. A file host would serve them
  // with HTTP 200, so remove the generated résumé namespace when it is gated.
  await rm(resumeDir, { recursive: true, force: true });
}

const files = await readdir(exportDir, {
  recursive: true,
  withFileTypes: true,
});
const pdfs = files
  .filter(
    (entry) => entry.isFile() && entry.name.toLowerCase().endsWith(".pdf"),
  )
  .map((entry) => relative(exportDir, join(entry.parentPath, entry.name)));

if (files.some((entry) => entry.isSymbolicLink())) {
  throw new Error("The Pages export must not contain symbolic links.");
}

if (resumePublished) {
  const expected = join("resume", approvedFilename);
  if (pdfs.length !== 1 || pdfs[0] !== expected) {
    throw new Error(
      "The static export must contain exactly the approved résumé PDF.",
    );
  }

  const [exported, approved] = await Promise.all([
    readFile(join(exportDir, expected)),
    readFile(join("assets", expected)),
  ]);
  if (
    approved.subarray(0, 5).toString() !== "%PDF-" ||
    !exported.equals(approved)
  ) {
    throw new Error("The exported résumé differs from the approved PDF.");
  }
} else if (pdfs.length !== 0) {
  throw new Error(
    "The static export contains a PDF while the résumé is gated.",
  );
}
