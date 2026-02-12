#!/usr/bin/env node
import { createServer } from "./server";
import { CandidateConfig, ServerConfig } from "./config";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

async function main() {
  const serverConfig: ServerConfig = {
    name: process.env.SERVER_NAME || "Candidate MCP Server",
    version: process.env.SERVER_VERSION || "1.0.0",
    mailgunApiKey: process.env.MAILGUN_API_KEY,
    mailgunDomain: process.env.MAILGUN_DOMAIN,
    contactEmail: process.env.CONTACT_EMAIL,
  };

  const candidateConfig: CandidateConfig = {
    name: process.env.CANDIDATE_NAME || "Candidate",
    resumeText: process.env.RESUME_TEXT,
    resumeUrl: process.env.RESUME_URL,
    linkedinUrl: process.env.LINKEDIN_URL,
    githubUrl: process.env.GITHUB_URL,
    websiteUrl: process.env.WEBSITE_URL,
    websiteText: process.env.WEBSITE_TEXT,
  };

  const server = createServer(serverConfig, candidateConfig);
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((error) => {
  console.error("Server error:", error);
  process.exit(1);
});