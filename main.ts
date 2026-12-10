// boost-x-daily-20261210-2000 entry summary.
// Reads POSTS.json (the 4 quote posts on X) and prints a plain-text summary
// of this make.fun boost-x entry: the posts, the make.fun posts they quote,
// and the play code they carry. Node 22, standard library only, no network.

import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const PLAY_CODE = "makefun-gondola-drizzle-bicycle";
const ACCOUNT = "@music199512";
const FLOOR_POST =
  "https://x.com/makefunai/status/2130517402744131860";

type PostsFile = { posts: string[] };

function loadPosts(): PostsFile {
  const here = dirname(fileURLToPath(import.meta.url));
  const raw = readFileSync(join(here, "POSTS.json"), "utf8");
  const parsed: unknown = JSON.parse(raw);
  if (
    typeof parsed !== "object" ||
    parsed === null ||
    !Array.isArray((parsed as PostsFile).posts)
  ) {
    throw new Error("POSTS.json must be an object with a posts array");
  }
  return parsed as PostsFile;
}

function main(): void {
  const { posts } = loadPosts();
  const lines: string[] = [];
  lines.push("Boost make.fun's newest posts on X — entry summary");
  lines.push(`Competition: boost-x-daily-20261210-2000`);
  lines.push(`Account: ${ACCOUNT}`);
  lines.push(`Play code: ${PLAY_CODE}`);
  lines.push(`Floor post: ${FLOOR_POST}`);
  lines.push(`Quote posts (${posts.length} of 4):`);
  for (const [index, url] of posts.entries()) {
    lines.push(`  ${index + 1}. ${url}`);
  }
  lines.push(
    "Each post quotes a different @makefunai post from the pool " +
      "(id >= floor post) and carries @makefunai plus the play code. " +
      "The four quoted posts are liked from the same account, and the " +
      "posts stay up and public until the results are out.",
  );
  console.log(lines.join("\n"));
}

main();
