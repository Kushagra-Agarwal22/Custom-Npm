#!/usr/bin/env node

import { execSync } from "child_process";
import readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("React project name you want to insert: ", (projectName) => {
  if (!projectName) {
    console.log("Project name empty hai. Ye galat hai.");
    rl.close();
    process.exit(1);
  }

  console.log("React + Tailwind project ban raha hai...");

  execSync(
    `npm create vite@latest ${projectName} -- --template react`,
    { stdio: "inherit" }
  );

  process.chdir(projectName);

  execSync("npm install", { stdio: "inherit" });
  execSync("npm install -D tailwindcss @tailwindcss/vite", {
    stdio: "inherit",
  });

  
  console.log("Project ready.");
  rl.close();
});
