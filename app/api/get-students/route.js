

import fs from "fs";
import path from "path";

export async function GET() {
  try {
    const filePath = path.join(process.cwd(), "app", "studentmail.txt");

    const fileData = await fs.promises.readFile(filePath, "utf8");

    const emails = fileData
      .split("\n")
      .map((line) => line.replace(/^\d+\.\s*/, "").trim())
      .filter((email) => email);

    return new Response(JSON.stringify({ emails }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    return new Response(
      JSON.stringify({ error: "Failed to read file" }),
      { status: 500 }
    );
  }
}

