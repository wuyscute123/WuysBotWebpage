window.WUYS_COMMAND_DATA = {
  meta: {
    sourceNote: 'Based on Wuys Bot v2.1 command list (120 commands across 13 categories, excluding 5 bot-owner-only commands).',
    excludedOwnerCommands: ['/adminpanel', '/buymilk', '/bot blacklist', '/bot unblacklist', '/random capcutuploader'],
    placeholders: {
      welcomeGoodbye: ['{user}', '{username}', '{server}', '{membercount}', '{moderator} (kick/ban only)']
    },
    whitelistScopes: [
      'all',
      'antinuke_channels',
      'antinuke_roles',
      'antinuke_ban_kick',
      'antinuke_webhooks',
      'antinuke_bots',
      'antinuke_guild',
      'automod_bypass'
    ]
  },
  categories: [
    { id: 'utilities', label: 'Utilities & Info', icon: '⚡', note: 'Available to everyone' },
    { id: 'voice', label: 'Voice & JTC', icon: '🔊', note: '/vc commands belong to Join-to-Create room owners' },
    { id: 'fun', label: 'Fun & Memes', icon: '🎭', note: 'Available to everyone · "check" commands are just for fun' },
    { id: 'economy', label: 'Economy (Wuys Coin)', icon: '🪙', note: 'Available to everyone · WC = Wuys Coin' },
    { id: 'casino', label: 'Casino', icon: '🎰', note: 'Available to everyone · Minimum bet 100 WC' },
    { id: 'moderation', label: 'Moderation', icon: '🔨', note: 'Requires Discord moderation permissions' },
    { id: 'messaging', label: 'Messaging & Branding', icon: '✨', note: 'Announcements, sticky messages, auto-reply, bulk emoji & free /customize' },
    { id: 'welcome', label: 'Welcome & Goodbye', icon: '👋', note: 'Manage Server · Supports {user}, {username}, {server}, {membercount}, {moderator}' },
    { id: 'management', label: 'Roles, Giveaways, Tickets & Logs', icon: '🎟️', note: 'Server utility & automation systems' },
    { id: 'security', label: 'Server Security', icon: '🛡️', note: 'Anti-Nuke, Honeypot, CAPTCHA Verify, Quarantine, Backups & Whitelist' },
    { id: 'audio', label: 'Audio FX', icon: '🎧', note: 'Available to everyone · Live in production · MP3 ≤ 15 MB, max 5 min' },
    { id: 'random', label: 'Random & Pickers', icon: '🎲', note: 'Available to everyone · CapCut templates, Vietlott 6/45, dice, recipes, pfp & banners' },
    { id: 'wordchain', label: 'Word Chain', icon: '🔤', note: 'Replaces Word Chain Bot Indently · English word chain game (easy & hard modes)' }
  ],
  commands: [
    // 1. Utilities & Info (11)
    { name: '/help', category: 'utilities', perm: 'Everyone', permTier: 'everyone', cd: null, desc: 'View the full list of commands inside the bot.', args: [] },
    { name: '/ping', category: 'utilities', perm: 'Everyone', permTier: 'everyone', cd: null, desc: 'Check the current bot latency.', args: [] },
    { name: '/botinfo', category: 'utilities', perm: 'Everyone', permTier: 'everyone', cd: null, desc: 'View general information about Wuys Bot (utility module).', args: [] },
    { name: '/botinfo (diagnostics)', category: 'utilities', perm: 'Everyone', permTier: 'everyone', cd: null, desc: 'View runtime, hardware, and latency diagnostics (wuys_admin module).', args: [] },
    { name: '/serverinfo', category: 'utilities', perm: 'Everyone', permTier: 'everyone', cd: null, desc: 'Display detailed information about the current server.', args: [] },
    { name: '/userinfo', category: 'utilities', perm: 'Everyone', permTier: 'everyone', cd: null, desc: 'Inspect account and server info for a member.', args: ['[user=you]: target member'] },
    { name: '/avatar', category: 'utilities', perm: 'Everyone', permTier: 'everyone', cd: null, desc: 'View a member’s full-size avatar.', args: ['[user=you]'] },
    { name: '/banner', category: 'utilities', perm: 'Everyone', permTier: 'everyone', cd: null, desc: 'View a member’s profile banner.', args: ['[user=you]'] },
    { name: '/afk', category: 'utilities', perm: 'Everyone', permTier: 'everyone', cd: null, desc: 'Set your AFK status; Wuys Bot notifies people who mention you.', args: ['<status>: AFK reason'] },
    { name: '/gentempmail', category: 'utilities', perm: 'Everyone', permTier: 'everyone', cd: null, desc: 'Generate a private temporary email link.', args: ['[name=random]: a-z, 0-9, _, -, max 30 chars'] },
    { name: '/genbarcodeusername', category: 'utilities', perm: 'Everyone', permTier: 'everyone', cd: null, desc: 'Generate a barcode-style Roblox username.', args: ['<length>: 3 to 30 characters'] },

    // 2. Voice & JTC (8)
    { name: '/setjtc', category: 'voice', perm: 'Manage Server', permTier: 'staff', cd: null, desc: 'Set the "Join to Create" trigger voice channel.', args: ['<channel>: trigger voice channel'] },
    { name: '/vc rename', category: 'voice', perm: 'Room Owner', permTier: 'everyone', cd: null, desc: 'Rename your temporary Join-to-Create voice channel.', args: ['<name>: new room name'] },
    { name: '/vc limit', category: 'voice', perm: 'Room Owner', permTier: 'everyone', cd: null, desc: 'Set the maximum user limit for your private voice room.', args: ['<number>: 0 to 99 (0 = unlimited)'] },
    { name: '/vc lock', category: 'voice', perm: 'Room Owner', permTier: 'everyone', cd: null, desc: 'Lock your private voice room against new joins.', args: [] },
    { name: '/vc unlock', category: 'voice', perm: 'Room Owner', permTier: 'everyone', cd: null, desc: 'Unlock your private voice room.', args: [] },
    { name: '/vc panel', category: 'voice', perm: 'Room Owner', permTier: 'everyone', cd: null, desc: 'Open the interactive control panel for your voice room.', args: ['[channel=current room]'] },
    { name: '/vcafk', category: 'voice', perm: 'Everyone', permTier: 'everyone', cd: null, desc: 'Bot joins your voice channel to idle 24/7 with auto-reconnect (1 per server).', args: [] },
    { name: '/vcstop', category: 'voice', perm: 'Everyone', permTier: 'everyone', cd: null, desc: 'Disconnect Wuys Bot from the current voice channel.', args: [] },

    // 3. Fun & Memes (13)
    { name: '/cf', category: 'fun', perm: 'Everyone', permTier: 'everyone', cd: '3s', desc: 'Flip a coin for fun without wagering.', args: ['<choice>: heads or tails'] },
    { name: '/checkgay', category: 'fun', perm: 'Everyone', permTier: 'everyone', cd: '5s', desc: 'Playful "gay meter" percentage command.', args: ['[user=you]'] },
    { name: '/checkles', category: 'fun', perm: 'Everyone', permTier: 'everyone', cd: '5s', desc: 'Playful "les meter" percentage command.', args: ['[user=you]'] },
    { name: '/checkhandsome', category: 'fun', perm: 'Everyone', permTier: 'everyone', cd: '5s', desc: 'Measure someone’s handsomeness percentage.', args: ['[user=you]'] },
    { name: '/checkdih', category: 'fun', perm: 'Everyone', permTier: 'everyone', cd: '5s', desc: 'Playful "size" meter meme command.', args: ['[user=you]'] },
    { name: '/rizz', category: 'fun', perm: 'Everyone', permTier: 'everyone', cd: '5s', desc: 'Send a pickup line to another member.', args: ['<user>: recipient'] },
    { name: '/snapchat', category: 'fun', perm: 'Everyone', permTier: 'everyone', cd: '5s', desc: 'Overlay a classic Snapchat-style caption bar onto an image.', args: ['<image>: image file', '<text>: max 80 characters'] },
    { name: '/memes', category: 'fun', perm: 'Everyone', permTier: 'everyone', cd: '10s', desc: 'Post a random video meme.', args: [] },
    { name: '/imgmemes', category: 'fun', perm: 'Everyone', permTier: 'everyone', cd: '8s', desc: 'Post a random image meme.', args: [] },
    { name: '/marry', category: 'fun', perm: 'Everyone', permTier: 'everyone', cd: '5s', desc: 'Propose marriage to a user (one partner per person).', args: ['<user>: partner'] },
    { name: '/brokeup', category: 'fun', perm: 'Everyone', permTier: 'everyone', cd: '5s', desc: 'End your current marriage.', args: [] },
    { name: '/slave', category: 'fun', perm: 'Everyone', permTier: 'everyone', cd: '5s', desc: 'Roleplay claim command (transfers ownership if already claimed).', args: ['<user>'] },
    { name: '/unslave', category: 'fun', perm: 'Everyone', permTier: 'everyone', cd: null, desc: 'Release a user you previously claimed.', args: ['<user>'] },

    // 4. Economy (8)
    { name: '/balance, /bal', category: 'economy', perm: 'Everyone', permTier: 'everyone', cd: null, desc: 'Check both your wallet and bank Wuys Coin balances.', args: [] },
    { name: '/bank', category: 'economy', perm: 'Everyone', permTier: 'everyone', cd: null, desc: 'View your Wuys Coin bank balance.', args: [] },
    { name: '/daily', category: 'economy', perm: 'Everyone', permTier: 'everyone', cd: '24h', desc: 'Claim 500 WC every 24h, with possible +100, +250, or +500 streak bonuses.', args: [] },
    { name: '/work', category: 'economy', perm: 'Everyone', permTier: 'everyone', cd: '30m', desc: 'Work a shift to earn 100 to 300 WC every 30 minutes.', args: [] },
    { name: '/deposit', category: 'economy', perm: 'Everyone', permTier: 'everyone', cd: null, desc: 'Move Wuys Coin from your wallet into your bank.', args: ['<amount>: greater than 0'] },
    { name: '/withdraw', category: 'economy', perm: 'Everyone', permTier: 'everyone', cd: null, desc: 'Withdraw Wuys Coin from your bank to your wallet.', args: ['<amount>: greater than 0'] },
    { name: '/give', category: 'economy', perm: 'Everyone', permTier: 'everyone', cd: '10s', desc: 'Send Wuys Coin to another member.', args: ['<user>: recipient', '<amount>: greater than 0'] },
    { name: '/leaderboard, /lb', category: 'economy', perm: 'Everyone', permTier: 'everyone', cd: null, desc: 'Display the Top 10 richest users (wallet + bank combined).', args: [] },

    // 5. Casino (9)
    { name: '/coinflipbet', category: 'casino', perm: 'Everyone', permTier: 'everyone', cd: '5s', desc: 'Wager Wuys Coin on a heads-or-tails coin flip.', args: ['<choice>: heads or tails', '<amount>: bet'] },
    { name: '/blackjack', category: 'casino', perm: 'Everyone', permTier: 'everyone', cd: '10s', desc: 'Play Blackjack against the Wuys Bot dealer.', args: ['[bet]: amount or "all"'] },
    { name: '/slots', category: 'casino', perm: 'Everyone', permTier: 'everyone', cd: '5s', desc: 'Spin the 3-reel slot machine.', args: ['<bet>'] },
    { name: '/penalty', category: 'casino', perm: 'Everyone', permTier: 'everyone', cd: '10s', desc: 'Penalty shootout minigame — consecutive goals raise your multiplier.', args: ['<bet>'] },
    { name: '/sweep', category: 'casino', perm: 'Everyone', permTier: 'everyone', cd: '10s', desc: '3×3 Minesweeper — reveal safe tiles to multiply your payout.', args: ['<bet>', '<mines>: 1 to 8'] },
    { name: '/dice', category: 'casino', perm: 'Everyone', permTier: 'everyone', cd: '5s', desc: 'Custom-odds dice roll; lower win chance pays higher multipliers.', args: ['<bet>', '<chance>: 0.1 to 99.9 (%)'] },
    { name: '/highcard', category: 'casino', perm: 'Everyone', permTier: 'everyone', cd: '5s', desc: 'Draw a card against the dealer and win on the higher card.', args: ['<bet>'] },
    { name: '/3cay', category: 'casino', perm: 'Everyone', permTier: 'everyone', cd: '5s', desc: 'Vietnamese 3-card game scored by the last digit of your total points.', args: ['<bet>'] },
    { name: '/horserace', category: 'casino', perm: 'Everyone', permTier: 'everyone', cd: '15s', desc: 'Bet on a live four-horse race.', args: ['<bet>', '<horse>: Red, Blue, Green, or Yellow'] },

    // 6. Moderation (6)
    { name: '/ban', category: 'moderation', perm: 'Ban Members', permTier: 'staff', cd: null, desc: 'Ban a member from the server and log the action.', args: ['<member>', '[reason=No reason provided.]'] },
    { name: '/kick', category: 'moderation', perm: 'Kick Members', permTier: 'staff', cd: null, desc: 'Kick a member from the server.', args: ['<member>', '[reason]'] },
    { name: '/timeout', category: 'moderation', perm: 'Moderate Members', permTier: 'staff', cd: null, desc: 'Temporarily mute/timeout a member.', args: ['<member>', '[duration=10]: minutes', '[reason]'] },
    { name: '/warn', category: 'moderation', perm: 'Moderate Members', permTier: 'staff', cd: null, desc: 'Issue and record a formal warning for a member.', args: ['<member>', '[reason]'] },
    { name: '/warnings', category: 'moderation', perm: 'Moderate Members', permTier: 'staff', cd: null, desc: 'Inspect all recorded warnings for a member.', args: ['<member>'] },
    { name: '/clear', category: 'moderation', perm: 'Manage Messages', permTier: 'staff', cd: null, desc: 'Bulk-delete recent messages in the current channel.', args: ['[amount=10]: 1 to 100'] },

    // 7. Messaging, Emoji & Customization (9)
    { name: '/say', category: 'messaging', perm: 'Administrator', permTier: 'admin', cd: null, desc: 'Make Wuys Bot send your message in the current channel.', args: ['<message>'] },
    { name: '/announcement', category: 'messaging', perm: 'Administrator', permTier: 'admin', cd: null, desc: 'Post a formatted announcement into a target channel.', args: ['<message>', '<channel>'] },
    { name: '/pinmessage', category: 'messaging', perm: 'Administrator', permTier: 'admin', cd: null, desc: 'Keep a sticky message pinned at the bottom of a channel.', args: ['<message>', '<channel>'] },
    { name: '/unpinmessage', category: 'messaging', perm: 'Administrator', permTier: 'admin', cd: null, desc: 'Disable the bottom sticky message in a channel.', args: ['<channel>'] },
    { name: '/autoreply add', category: 'messaging', perm: 'Administrator', permTier: 'admin', cd: null, desc: 'Create a keyword-triggered automatic reply.', args: ['<word>: trigger keyword', '<message>: response'] },
    { name: '/autoreply remove', category: 'messaging', perm: 'Administrator', permTier: 'admin', cd: null, desc: 'Remove an existing auto-reply keyword.', args: ['<word>'] },
    { name: '/autoreply list', category: 'messaging', perm: 'Administrator', permTier: 'admin', cd: null, desc: 'List all configured auto-reply triggers.', args: [] },
    { name: '/emojiupload', category: 'messaging', perm: 'Manage Emojis', permTier: 'staff', cd: '70m / server', desc: 'Bulk upload server emojis from a .zip archive (filenames become emoji names).', args: ['<file>: .zip archive'] },
    { name: '/customize', category: 'messaging', perm: 'Administrator', permTier: 'admin', cd: null, desc: 'Customize the bot’s nickname, avatar, banner, and bio for your server — completely free.', args: ['[avatar]', '[banner]', '[name]', '[bio]'] },

    // 8. Welcome & Goodbye (4)
    { name: '/setwelcome', category: 'welcome', perm: 'Manage Server', permTier: 'staff', cd: null, desc: 'Configure welcome messages and optional custom or default GIFs.', args: ['<channel>', '[message]', '[have_welcome_gif=no]', '[gif]: custom GIF URL'] },
    { name: '/testwelcome', category: 'welcome', perm: 'Manage Server', permTier: 'staff', cd: null, desc: 'Send a live preview of the configured welcome message.', args: [] },
    { name: '/setgoodbye', category: 'welcome', perm: 'Manage Server', permTier: 'staff', cd: null, desc: 'Set separate goodbye templates for natural leave, kick, and ban events.', args: ['<channel>', '[leave_message]', '[kick_message]', '[ban_message]', '[have_goodbye_gif=no]', '[gif]'] },
    { name: '/testgoodbye', category: 'welcome', perm: 'Manage Server', permTier: 'staff', cd: null, desc: 'Send a live preview of the goodbye message.', args: ['[kind]: Leave, Kick, or Ban'] },

    // 9. Roles, Giveaways, Tickets & Logging (13)
    { name: '/reactionrole', category: 'management', perm: 'Manage Roles', permTier: 'staff', cd: null, desc: 'Create an interactive button panel for self-assignable roles.', args: ['<channel>', '<role>', '<label>: button text', '[emoji]', '[title=🎭 Role Selection]'] },
    { name: '/autorole set', category: 'management', perm: 'Manage Roles', permTier: 'staff', cd: null, desc: 'Set a role automatically granted to every new member.', args: ['<role>'] },
    { name: '/autorole remove', category: 'management', perm: 'Manage Roles', permTier: 'staff', cd: null, desc: 'Remove an auto-assigned join role.', args: ['<role>'] },
    { name: '/giveaway create', category: 'management', perm: 'Manage Server', permTier: 'staff', cd: null, desc: 'Launch a timed giveaway in a channel.', args: ['<channel>', '<prize>', '[duration=60]: minutes', '[winners=1]'] },
    { name: '/giveaway end', category: 'management', perm: 'Manage Server', permTier: 'staff', cd: null, desc: 'End an active giveaway early and pick winners.', args: ['<message_id>: giveaway message ID'] },
    { name: '/giveaway reroll', category: 'management', perm: 'Manage Server', permTier: 'staff', cd: null, desc: 'Reroll new winners for a finished giveaway.', args: ['<message_id>'] },
    { name: '/ticketpanel', category: 'management', perm: 'Manage Server', permTier: 'staff', cd: null, desc: 'Deploy a support ticket panel with Open Ticket, Close, Delete, Urgent ping & HTML transcripts.', args: ['<channel>', '[title=Support Tickets]', '[description]', '[staff_role]'] },
    { name: '/ticketcontroller', category: 'management', perm: 'Administrator', permTier: 'admin', cd: null, desc: 'Bulk close, delete, or recover ticket records across the server (with Confirm/Cancel gate).', args: ['<action>: delete_all, close_all, or fix_all'] },
    { name: '/ticketblacklist', category: 'management', perm: 'Administrator', permTier: 'admin', cd: null, desc: 'Block a user from opening tickets in this server.', args: ['<user>: user to block', '<reason>: why this user is blocked'] },
    { name: '/ticketunblacklist', category: 'management', perm: 'Administrator', permTier: 'admin', cd: null, desc: 'Let a blacklisted user open tickets again.', args: ['<user>: user to unblock'] },
    { name: '/setlog', category: 'management', perm: 'Manage Server', permTier: 'staff', cd: null, desc: 'Assign the channel for server event logging.', args: ['<channel>'] },
    { name: '/logtoggle', category: 'management', perm: 'Manage Server', permTier: 'staff', cd: null, desc: 'Toggle individual log categories (messages, roles, channels, nicknames, voice).', args: ['<log_type>', '<enabled>: True or False'] },
    { name: '/logstatus', category: 'management', perm: 'Manage Server', permTier: 'staff', cd: null, desc: 'Display which log event categories are currently enabled.', args: [] },

    // 10. Server Security (23)
    { name: '/honeypot', category: 'security', perm: 'Administrator', permTier: 'admin', cd: null, desc: 'Turn a channel into an anti-raid trap; anyone messaging in it is punished (including compromised admins/owners).', args: ['See Honeypot Config tab below for all 11 flags'] },
    { name: '/setup_verify', category: 'security', perm: 'Administrator', permTier: 'admin', cd: null, desc: 'Deploy a CAPTCHA verification gate in the current channel.', args: ['<verified_role>', '[unverified_role]'] },
    { name: '/config_security', category: 'security', perm: 'Server Owner', permTier: 'owner', cd: null, desc: 'Interactive control panel to toggle every server protection module on or off.', args: [] },
    { name: '/security setup', category: 'security', perm: 'Server Owner', permTier: 'owner', cd: null, desc: 'Configure Anti-Nuke rate limits, punishments, account age gate, alert channel, and quarantine role.', args: ['See /security setup tab below for all 8 parameters'] },
    { name: '/lockdown', category: 'security', perm: 'Administrator', permTier: 'admin', cd: null, desc: 'Lock or unlock all server channels at once.', args: ['<mode>: on or off', '[reason]'] },
    { name: '/panic_mode', category: 'security', perm: 'Server Owner', permTier: 'owner', cd: null, desc: 'Emergency lockdown: lock channels, raise verification level, and delete invites.', args: [] },
    { name: '/quarantine', category: 'security', perm: 'Administrator', permTier: 'admin', cd: null, desc: 'Isolate a suspicious member (saving their roles) or release them.', args: ['<action>: isolate or release', '<member>', '[reason]'] },
    { name: '/dashboard', category: 'security', perm: 'Everyone', permTier: 'everyone', cd: null, desc: 'Generate a visual security radar image and status report.', args: [] },
    { name: '/scan_server', category: 'security', perm: 'Administrator', permTier: 'admin', cd: null, desc: 'Audit roles, bots, channels, and dangerous permissions for vulnerabilities.', args: [] },
    { name: '/incidents', category: 'security', perm: 'Administrator', permTier: 'admin', cd: null, desc: 'Review the recorded security incident log.', args: [] },
    { name: '/backup create', category: 'security', perm: 'Administrator', permTier: 'admin', cd: null, desc: 'Create a snapshot of your server’s role and channel structure.', args: [] },
    { name: '/backup list', category: 'security', perm: 'Administrator', permTier: 'admin', cd: null, desc: 'List all saved server structure backups.', args: [] },
    { name: '/backup restore', category: 'security', perm: 'Server Owner', permTier: 'owner', cd: null, desc: 'Recreate missing roles and channels from a backup snapshot.', args: ['<backup_code>: format WUYS-XXXXXX'] },
    { name: '/backup delete', category: 'security', perm: 'Server Owner', permTier: 'owner', cd: null, desc: 'Delete a saved server backup.', args: ['<backup_code>'] },
    { name: '/whitelist add_user', category: 'security', perm: 'Server Owner', permTier: 'owner', cd: null, desc: 'Exempt a trusted user from specific security triggers.', args: ['<member>', '[scope=all]'] },
    { name: '/whitelist add_role', category: 'security', perm: 'Server Owner', permTier: 'owner', cd: null, desc: 'Exempt a trusted role from security or AutoMod triggers.', args: ['<role>', '[scope=automod_bypass]'] },
    { name: '/whitelist remove', category: 'security', perm: 'Server Owner', permTier: 'owner', cd: null, desc: 'Remove all security exemptions for a user or role ID.', args: ['<target_id>: user or role ID'] },
    { name: '/whitelist list', category: 'security', perm: 'Server Owner', permTier: 'owner', cd: null, desc: 'View all whitelisted users and roles.', args: [] },
    { name: '/filter add', category: 'security', perm: 'Manage Server', permTier: 'staff', cd: null, desc: 'Add a blocked word or phrase with automatic punishment.', args: ['<punishment>: delete_warn or timeout_10m', '<phrase>'] },
    { name: '/filter remove', category: 'security', perm: 'Manage Server', permTier: 'staff', cd: null, desc: 'Remove a phrase from the AutoMod word filter.', args: ['<phrase>'] },
    { name: '/filter list', category: 'security', perm: 'Manage Server', permTier: 'staff', cd: null, desc: 'View all filtered words and phrases.', args: [] },
    { name: '/blacklist add', category: 'security', perm: 'Administrator', permTier: 'admin', cd: null, desc: 'Add a user ID to the server auto-ban threat list.', args: ['<user_id>', '[threat_type=RAIDER]: RAIDER, SCAMMER, NUKE_ACTOR, or SELFBOT', '[reason]'] },
    { name: '/blacklist remove', category: 'security', perm: 'Administrator', permTier: 'admin', cd: null, desc: 'Remove a user ID from the threat blacklist.', args: ['<user_id>'] },
    { name: '/blacklist list', category: 'security', perm: 'Administrator', permTier: 'admin', cd: null, desc: 'Inspect recent threat blacklist entries.', args: [] },

    // 11. Audio Effects (6)
    { name: '/audio earrape', category: 'audio', perm: 'Everyone', permTier: 'everyone', cd: null, desc: 'Extreme volume & distortion effect (lower your speaker volume!).', args: ['<file>: MP3 ≤ 15 MB'] },
    { name: '/audio bassboost', category: 'audio', perm: 'Everyone', permTier: 'everyone', cd: null, desc: 'Amplify low-end bass frequencies.', args: ['<file>: MP3 ≤ 15 MB'] },
    { name: '/audio corrupt', category: 'audio', perm: 'Everyone', permTier: 'everyone', cd: null, desc: 'Apply glitch, stutter, and audio corruption artifacts.', args: ['<file>: MP3 ≤ 15 MB'] },
    { name: '/audio ghost', category: 'audio', perm: 'Everyone', permTier: 'everyone', cd: null, desc: 'Eerie, slowed, reverb-heavy vocal effect.', args: ['<file>: MP3 ≤ 15 MB'] },
    { name: '/audio 8d', category: 'audio', perm: 'Everyone', permTier: 'everyone', cd: null, desc: 'Spatial 8D audio panning around your head (best with headphones).', args: ['<file>: MP3 ≤ 15 MB'] },
    { name: '/audio changespeed', category: 'audio', perm: 'Everyone', permTier: 'everyone', cd: null, desc: 'Shift playback speed and pitch proportionally.', args: ['<mode>: slowed (-15%), superslowed (-25%), ultraslowed (-35%), speedup (+20%)', '<file>: MP3 ≤ 15 MB'] },

    // 12. Random & Pickers (6 - nnqrandom.py; /random capcutuploader is bot-owner-only)
    { name: '/random capcuttemplate', category: 'random', perm: 'Everyone', permTier: 'everyone', cd: null, desc: '(For Vietnamese users) Get a random CapCut template video & link button. Leave empty to list template counts per image count.', args: ['[images]: 1 to 100'] },
    { name: '/random vietlott', category: 'random', perm: 'Everyone', permTier: 'everyone', cd: null, desc: 'Generate a random Vietlott 6/45 number set (6 numbers from 01 to 45).', args: [] },
    { name: '/random dice', category: 'random', perm: 'Everyone', permTier: 'everyone', cd: null, desc: 'Roll a six-sided die (1–6).', args: [] },
    { name: '/random cookingrecipe', category: 'random', perm: 'Everyone', permTier: 'everyone', cd: null, desc: 'Get a random cooking recipe file (.txt).', args: [] },
    { name: '/random pfp', category: 'random', perm: 'Everyone', permTier: 'everyone', cd: null, desc: 'Get a random profile picture (png / jpg / gif / webp).', args: [] },
    { name: '/random banner', category: 'random', perm: 'Everyone', permTier: 'everyone', cd: null, desc: 'Get a random banner image (png / jpg / gif / webp).', args: [] },

    // 13. Word Chain (3 - nnqwordchain.py)
    { name: '/wordchain setchannel', category: 'wordchain', perm: 'Manage Server', permTier: 'staff', cd: null, desc: 'Set the English word chain game channel and start a new round.', args: ['<channel>: game channel'] },
    { name: '/wordchain delchannel', category: 'wordchain', perm: 'Manage Server', permTier: 'staff', cd: null, desc: 'Remove the word chain channel and stop the active game.', args: [] },
    { name: '/wordchain setdifficulty', category: 'wordchain', perm: 'Manage Server', permTier: 'staff', cd: null, desc: 'Change game difficulty and restart the current round.', args: ['<level>: easy (last letter) or hard (last 2 letters)'] }
  ],
  deepConfigs: {
    honeypot: [
      { flag: '<channel>', meaning: 'Channel designated as the honeypot trap.' },
      { flag: '<embed_message>', meaning: 'Warning embed text (skipped if hidden=yes).' },
      { flag: '[hidden=no]', meaning: 'Hide warning embed so the channel looks completely normal.' },
      { flag: '[random_name=no]', meaning: 'Periodically rotate the trap channel name automatically.' },
      { flag: '[rename_interval_hours=6]', meaning: 'Hours between automatic trap channel renames.' },
      { flag: '[softban=no]', meaning: 'Softban (ban then unban to purge messages); otherwise kicks.' },
      { flag: '[softban_minutes=10]', meaning: 'Duration of temporary softban in minutes.' },
      { flag: '[show_honeypot_kick_count=no]', meaning: 'Display the running count of caught raiders.' },
      { flag: '[delete_history_minutes=5]', meaning: 'Recent message history window (minutes) purged by fallback.' },
      { flag: '[owner_fallback=yes]', meaning: 'If the server owner account is compromised: purge recent messages & send alert.' },
      { flag: '[administrator_fallback=yes]', meaning: 'If an admin account is compromised: purge recent messages & alert server owner.' }
    ],
    security: [
      { flag: '[alert_channel]', meaning: 'Channel receiving security alerts and audit logs.' },
      { flag: '[quarantine_role]', meaning: 'Role assigned when isolating a suspicious member.' },
      { flag: '[punishment=quarantine]', meaning: 'Action on trigger: quarantine, kick, or ban.' },
      { flag: '[max_channel_ops=3]', meaning: 'Max channel edits/deletions per minute (1 to 15).' },
      { flag: '[max_role_ops=3]', meaning: 'Max role edits/deletions per minute (1 to 15).' },
      { flag: '[max_ban_kick=4]', meaning: 'Max bans or kicks per minute (1 to 20).' },
      { flag: '[min_account_days=3]', meaning: 'Minimum Discord account age required on join (0 to 90 days).' },
      { flag: '[timezone=UTC]', meaning: 'Server timezone for logs & alerts, e.g. Asia/Ho_Chi_Minh.' }
    ]
  }
};
