#!/usr/bin/env node 

const { Command } = require("commander") 
const init = require("./commands/init");
const clean = require("./commands/clean");

const program = new Command();

program
    .name("bi_cli")
    .description("CLI for developers")
    .version("1.0.0");

program
    .command('init')
    .description('Initialize a project')
    .option("-d, --docker", "Add a Dockerfile")
    .option("-t, --typescript", "Init TypeScript")
    .action(init);

program
    .command('clean')
    .description('Clean the project')
    .action(clean);

program.parse(process.argv);
// console.log("Hello from my first cli 🚀");
// const args = process.argv.slice(2);
// console.log("Arguments: ", args);
// if (args[0] === 'hello') {
//     console.log("Hello 👋");
// } else {
//     console.log("Unknown command!");
// }