const chalk = require("chalk");
const readline = require("readline");

const quotes = [
  { content: "The only limit is your imagination.", author: "Alex" },
  { content: "Code is like humor. When you have to explain it, it’s bad.", author: "Cory" },
  { content: "Experience is the best teacher.", author: "Unknown" },
  { content: "Fall down seven times, get up eight.", author: "Japanese Proverb" }
];

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function fetchQuote() {
  const quote = quotes[Math.floor(Math.random() * quotes.length)];
  console.log(chalk.cyan.bold("\n=== Random Quote ==="));
  console.log(chalk.yellow(`"${quote.content}"`));
  console.log(chalk.green(`– ${quote.author}\n`));
}

function ask() {
  rl.question("Press Enter for a new quote or type 'exit': ", (answer) => {
    if (answer.toLowerCase() === "exit") {
      rl.close();
    } else {
      fetchQuote();
      ask();
    }
  });
}

ask();
