import TelegramBot from "node-telegram-bot-api";

export class TelegramApi {
  private readonly token: string;
  private readonly chatId: string;

  private readonly api: TelegramBot;

  constructor(token: string, chatId: string) {
    this.token = token;
    this.chatId = chatId;
    this.api = new TelegramBot(token, { polling: false });
    this.api.on("message", (msg) => {});
  }

  public async sendMessage(chatId: string, message: string) {
    try {
      await this.api.sendMessage(this.chatId, message);
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Unknown error";
      throw new Error(`Telegram API error: ${errorMessage}`);
    }
  }
}
