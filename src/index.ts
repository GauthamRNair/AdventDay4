import { App } from "@slack/bolt";
import { config } from "dotenv"

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!
});

(async () => {
    app.event('member_joined_channel', async ({event, say}) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`Welcome <@${event.user}> to my channel!!!!`);
        }
    });

    app.message('you all', async ({message, say}) => {
        if (
            message.subtype === undefined ||
            message.subtype === 'bot_message' ||
            message.subtype === 'file_share' ||
            message.subtype === 'thread_broadcast'
        ) {
            await say(`don't you mean "y'all"?`);
        }
    });

    app.command('/sup', async ({command, ack, respond}) => {
        await ack();

        await respond(`sup, didn't know u were chill like that fr`);
    });


    await app.start(process.env.PORT || 3000);

    app.logger.info("You're slack bot is running!!!!!")
})();
