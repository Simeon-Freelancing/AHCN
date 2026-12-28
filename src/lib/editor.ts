// The editor is open on your own computer. On a live site it stays off until GitHub sign-in is set up,
// so that visitors can never change content.
export const editorEnabled =
  process.env.NODE_ENV === "development" ||
  Boolean(process.env.KEYSTATIC_REPO && process.env.KEYSTATIC_GITHUB_CLIENT_ID && process.env.KEYSTATIC_GITHUB_CLIENT_SECRET && process.env.KEYSTATIC_SECRET);
