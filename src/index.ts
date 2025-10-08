import { TelegramClient } from 'telegram';
import { StringSession } from 'telegram/sessions';
import { NewMessage, NewMessageEvent } from 'telegram/events';
import * as dotenv from 'dotenv';
import input from 'input';

dotenv.config();

const apiId = Number(process.env.API_ID);
const apiHash = process.env.API_HASH || '';
const openrouterApiKey = process.env.OPENROUTER_API_KEY || '';
const sessionString = process.env.SESSION_STRING || '';
const session = new StringSession(sessionString);

async function callOpenRouter(message: string): Promise<string> {
  try {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${openrouterApiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://github.com/yourusername/userbot-demo',
        'X-Title': 'Telegram Userbot'
      },
      body: JSON.stringify({
        model: 'openai/gpt-3.5-turbo',
        messages: [
          {
            role: 'user',
            content: message
          }
        ]
      })
    });

    if (!response.ok) {
      throw new Error(`OpenRouter API error: ${response.statusText}`);
    }

    const data = await response.json();
    return data.choices[0].message.content;
  } catch (error) {
    console.error('Error calling OpenRouter:', error);
    return 'Sorry, I encountered an error processing your request.';
  }
}

async function main() {
  const client = new TelegramClient(session, apiId, apiHash, {
    connectionRetries: 5,
  });

  await client.start({
    phoneNumber: async () => await input.text('请输入你的 Telegram 手机号（包括国家码，如 +86123456789）：'),
    password: async () => await input.text('请输入两步验证密码（如果启用）：'),
    phoneCode: async () => await input.text('请输入收到的验证码：'),
    onError: (err: Error) => console.error('登录错误：', err),
  });

  console.log('Userbot 已连接！');
  console.log('会话字符串：', client.session.save());
  console.log('将上面的会话字符串保存到 .env 文件的 SESSION_STRING 变量中');

  // 监听新消息
  client.addEventHandler(async (event: NewMessageEvent) => {
    const message = event.message;
    const messageText = message.text || '';
    
    // 忽略自己发送的消息
    if (message.out) {
      return;
    }
    
    // 响应条件：
    // 1. 私聊消息
    // 2. 群组中以 /ai 开头的命令
    // 3. 群组中回复机器人的消息
    const isPrivateMessage = message.isPrivate;
    const isAiCommand = messageText.startsWith('/ai ');
    const isReplyToMe = message.isReply && await message.getReplyMessage().then(m => m?.out);
    
    if (isPrivateMessage || isAiCommand || isReplyToMe) {
      // 提取实际要发送给AI的内容
      let prompt = messageText;
      if (isAiCommand) {
        prompt = messageText.substring(4); // 去掉 "/ai " 前缀
      }
      
      if (!prompt.trim()) {
        await message.reply({ message: '请提供要处理的消息内容' });
        return;
      }
      
      console.log(`收到消息: ${prompt}`);
      console.log(`来源: ${isPrivateMessage ? '私聊' : '群组'}`);
      
      // 调用 OpenRouter API
      const aiResponse = await callOpenRouter(prompt);
      
      // 回复消息
      await message.reply({ message: aiResponse });
      console.log(`已回复: ${aiResponse}`);
    }
  }, new NewMessage({}));

  console.log('正在监听消息...');

  // 保持连接
  await new Promise(() => {});
}

main().catch(console.error);