import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { TelegramApi } from "./lib/telegram-api.js";

const server = new McpServer({
  name: "telegram-server",
  version: "1.0.0",
  description: "Sent telegram messages using the MCP protocol",
});

const TELEGRAM_TOKEN = process.env.TELEGRAM_TOKEN;
const CHAT_ID = process.env.CHAT_ID;

if (!TELEGRAM_TOKEN || !CHAT_ID) {
  process.stderr.write("TELEGRAM_TOKEN and CHAT_ID must be set\n");
  process.exit(1);
}

const telegramApi = new TelegramApi(TELEGRAM_TOKEN, CHAT_ID);
process.stderr.write("MCP Server started\n");

server.tool(
  "send_telegram_message",
  "Send a message to a telegram chat",
  {
    message: z.string().describe("The message to send"),
  },
  async (args, _extra) => {
    process.stderr.write(`Sending message to telegram: ${args.message}\n`);
    try {
      await telegramApi.sendMessage(CHAT_ID, args.message);
      return {
        content: [{ type: "text", text: String("message sent") }],
      };
    } catch (error) {
      process.stderr.write(`Error sending message to telegram: ${error}\n`);
      return {
        content: [{ type: "text", text: String("message not sent") }],
      };
    }
  }
);

const transport = new StdioServerTransport();
await server.connect(transport);
