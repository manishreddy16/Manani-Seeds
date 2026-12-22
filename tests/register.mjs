// Lets Node's built-in test runner import the project's TypeScript sources
// directly (Node >= 22.18 strips types natively). Only two things need help:
// the "@/..." path alias and extension-less relative imports.
import { register } from "node:module";

register("./loader.mjs", import.meta.url);
