import express from "express";
import admin from "firebase-admin";

globalThis.__NETLIFY_EXPRESS__ = express;
globalThis.__NETLIFY_FIREBASE_ADMIN__ = admin;

await import("../../server.js");

export const config = {
  includedFiles: ["../../public/**"],
};
