const fs = require('fs');
const path = require('path');
const { Chalk, default: chalk } = require('chalk');
const inquirer = require("inquirer");
// console.log(inquirer);
module.exports = async () => {
    const cwd = process.cwd();
    const filesToDelete = [
        path.join(cwd, "src"),
        path.join(cwd, "Dockerfile"),
        path.join(cwd, ".gitignore"),
        path.join(cwd, "README.md"),
        path.join(cwd, "tsconfig.json")
    ];
    // Ask for confirmation before clean the project
    const answer = await inquirer.default.prompt([
        {
            type: "confirm",
            name: "confirm",
            message: "⚠️ Are you sure you want to clean the project!",
            default: true
        }
    ]);
    if (!answer.confirm) {
        console.log(chalk.yellow("❌ Cleaning cancelled"));
        return;
    }
    console.log(chalk.bgBlue("🧹 Cleaning..."));

    filesToDelete.forEach((filePath) => {
        if (fs.existsSync(filePath)) {
            const stats = fs.statSync(filePath);
            if (stats.isDirectory()) {
                fs.rmSync(filePath, { recursive: true, force: true });
            } else {
                fs.unlinkSync(filePath);
            }
            console.log(chalk.green(`🗑️ Deleted: ${path.basename(filePath)}`));
        }
    })
    console.log(chalk.green("✅ Project cleaned!"));
}
