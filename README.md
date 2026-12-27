# Slack Welcomer Bot

A Slack bot for my personal channel. Built for Hack Club Advent, Day 4.

## Features
- **Welcome message:** greets anyone who joins the channel.
- **"You all" correction:** replies to messages containing "you all" with a nudge to say "y'all."
- **`/sup` command:** responds with a casual greeting.

## Demo
Join my channel to try it: [HERE](https://hackclub.enterprise.slack.com/archives/C0CTNJJ639B)

## Built with
- TypeScript
- [Slack Bolt for JavaScript](https://slack.dev/bolt-js)
- dotenv
- Hosted on ngrok for now

## Running it yourself
1. Create a Slack app with the `member_joined_channel` and message events, plus a `/sup` slash command.
2. Copy your tokens into `.env`:
```
SLACK_BOT_TOKEN=...
SLACK_SIGNING_SECRET=...
CHANNEL_ID=...
```

3. Run:
```bash
npm install
npm run dev
```