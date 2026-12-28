const path = require("path");
const readline = require("readline");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

dotenv.config({ path: path.join(__dirname, ".env") });

const connectDB = require("./config/db");
const User = require("./models/User");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validatePassword = (password) => {
  if (typeof password !== "string" || password.length < 8) {
    return "Password must be at least 8 characters long.";
  }
  if (!/[A-Za-z]/.test(password)) {
    return "Password must contain at least one letter.";
  }
  if (!/[0-9]/.test(password)) {
    return "Password must contain at least one number.";
  }
  if (!/[^A-Za-z0-9\s]/.test(password)) {
    return "Password must contain at least one special character.";
  }
  return null;
};

const ask = (rl, question) =>
  new Promise((resolve) => rl.question(question, (answer) => resolve(answer.trim())));

const askHidden = (question) =>
  new Promise((resolve) => {
    const stdin = process.stdin;
    const stdout = process.stdout;
    let value = "";

    stdout.write(question);

    if (!stdin.isTTY) {
      const rl = readline.createInterface({ input: stdin, output: stdout });
      rl.question("", (ans) => {
        rl.close();
        resolve(ans.trim());
      });
      return;
    }

    stdin.resume();
    stdin.setRawMode(true);
    stdin.setEncoding("utf8");

    const onData = (char) => {
      if (char === "\r" || char === "\n" || char === "\u0004") {
        stdin.setRawMode(false);
        stdin.pause();
        stdin.removeListener("data", onData);
        stdout.write("\n");
        resolve(value);
      } else if (char === "\u0003") {
        stdin.setRawMode(false);
        stdout.write("\n");
        process.exit(1);
      } else if (char === "\u007f" || char === "\b") {
        if (value.length > 0) {
          value = value.slice(0, -1);
          stdout.write("\b \b");
        }
      } else {
        value += char;
        stdout.write("*");
      }
    };

    stdin.on("data", onData);
  });

const promptStrongPassword = async () => {
  while (true) {
    const password = await askHidden("Enter password (8+ chars, letter, number, special): ");
    const err = validatePassword(password);
    if (err) {
      console.log(`  ${err}`);
      continue;
    }
    const confirm = await askHidden("Confirm password: ");
    if (password !== confirm) {
      console.log("  Passwords do not match. Try again.");
      continue;
    }
    return password;
  }
};

async function run() {
  const args = process.argv.slice(2);
  const shouldSetPassword = args.includes("--set-password");
  const emailArg = args.find((arg) => !arg.startsWith("--"));

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  try {
    const rawEmail = emailArg || (await ask(rl, "Enter admin email: "));
    const email = rawEmail.trim().toLowerCase();

    if (!EMAIL_REGEX.test(email)) {
      console.error("Invalid email format.");
      process.exitCode = 1;
      return;
    }

    await connectDB();

    let user = await User.findOne({ email })
      .collation({ locale: "en", strength: 2 })
      .select("+password");

    if (user) {
      user.email = email;
      user.role = "admin";

      if (!user.password || shouldSetPassword) {
        rl.close();
        if (!user.password) {
          console.log(`Found existing account "${user.name}" without a password.`);
        } else {
          console.log(`Updating password for "${user.name}".`);
        }
        const newPassword = await promptStrongPassword();
        user.password = await bcrypt.hash(newPassword, 10);
      }

      await user.save();
      console.log(`Success: "${user.email}" is now an admin.`);
    } else {
      const name = (await ask(rl, "User not found. Enter full name to create admin: ")) || "Admin";
      rl.close();
      const newPassword = await promptStrongPassword();
      const hashedPassword = await bcrypt.hash(newPassword, 10);

      user = await User.create({
        name,
        email,
        password: hashedPassword,
        role: "admin",
      });

      console.log(`Success: Created admin account "${user.email}".`);
    }
  } catch (error) {
    console.error("Error:", error.message);
    process.exitCode = 1;
  } finally {
    try {
      rl.close();
    } catch {
      // ignore if already closed
    }
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
  }
}

run();

