const fs = require('fs');
const path = require('path');
const { Chalk } = require('chalk');

module.exports = (options) => {
    const chalk = new Chalk();
    const cwd = process.cwd();

    const srcDir = path.join(cwd, "src");
    const indexFile = path.join(srcDir, "index.js");
    const gitignoreFile = path.join(cwd, ".gitignore");
    const readmeFile = path.join(cwd, "README.md");
    if (!fs.existsSync(srcDir)) {
        fs.mkdirSync(srcDir, { recursive: true });
    }
    fs.writeFileSync(indexFile, "// Entry point\n");
    fs.writeFileSync(gitignoreFile, "node_modules/\n");
    fs.writeFileSync(readmeFile, "# New project\n");

    if (options.docker) {
        fs.writeFileSync(path.join(cwd, "Dockerfile"), "FROM node:18\n");
        console.log(chalk.cyan("🐳 Dockerfile added!"));
    }
    if (options.typescript) {
        fs.writeFileSync(path.join(cwd, "tsconfig.json"), "{}\n");
        console.log(chalk.yellow("💎 Typescript configured!"));
    }
    console.log(chalk.green("✅ Project initialized!"));
}