(function () {
  const STORAGE_KEY = 'wuys_lang';
  const listeners = new Set();

  const vi = {
    'page.title.index': 'Wuys Bot v2.1 — Một bot. Gánh cả server Discord.',
    'page.title.status': 'Trạng thái Wuys Bot — Giám sát trực tiếp',

    // Shared nav (concise single-line labels) & footer
    'nav.features': 'Bảo mật',
    'nav.replace': 'Thay 11 Bot',
    'nav.commands': 'Lệnh',
    'nav.commandsFull': '120 Lệnh',
    'nav.branding': 'Tùy chỉnh',
    'nav.reviews': 'Đánh giá',
    'nav.changelog': 'Cập nhật',
    'nav.support': 'Ủng hộ',
    'nav.status': 'Trạng thái',
    'nav.home': 'Trang chủ',
    'nav.tos': 'Điều khoản',
    'nav.tosFull': 'Điều khoản dịch vụ',
    'nav.privacy': 'Bảo mật',
    'nav.privacyFull': 'Chính sách bảo mật',
    'nav.addBot': 'Thêm Wuys Bot',
    'footer.copy': 'Wuys Bot v2.1 · Phát triển bởi <code style="font-family:var(--font-mono);color:var(--ink-muted);">@ne8d</code>',

    // Pills
    'pill.soon': 'Sắp có',
    'pill.new': 'Mới v2.0',
    'pill.reworked': 'Làm lại',
    'pill.upgraded': 'Nâng cấp',
    'pill.logged': 'Có log',
    'pill.newGame': 'Game mới v2.0',

    // Hero
    'hero.eyebrow': '<span class="eyebrow-dot" aria-hidden="true"></span> v2.1 Hoạt động · Luôn 0đ',
    'hero.title': 'Một bot.<br><span class="grad">Gánh cả server.</span>',
    'hero.lead': 'Wuys Bot 2.1 sở hữu bộ <strong>bảo mật cao cấp</strong>, Nối từ &amp; Random tiện ích, Audio FX đang hoạt động, <strong>120 lệnh</strong> và tùy chỉnh bot theo server hoàn toàn miễn phí — không paywall.',
    'hero.ctaAdd': 'Thêm Wuys Bot vào Discord',
    'hero.ctaCmds': 'Xem 120 Lệnh ↓',
    'hero.warn': '<strong>Cẩn thận bot giả mạo.</strong> Chỉ thêm Wuys Bot chính chủ từ trang này.',
    'hero.bot8194Sub': 'Bản tiếng Anh · Online',
    'hero.bot1666Sub': 'Bản tiếng Việt · Sắp ra mắt',

    // Showcase tabs
    'tab.security': 'Anti-Nuke',
    'tab.honeypot': 'Honeypot',
    'tab.casino': 'Casino & Game',
    'tab.branding': 'Đổi diện mạo',

    // Metrics
    'metric.servers': 'Server đang dùng',
    'metric.members': 'Thành viên phục vụ',
    'metric.largest': 'Server lớn nhất (Altheris)',
    'metric.commands': 'Lệnh slash',
    'metric.free': 'Mãi mãi · Không paywall',

    // Features
    'feat.eyebrow': 'Lưới phòng thủ & Hệ thống cốt lõi',
    'feat.title': 'Bảo vệ server tích hợp & công cụ được làm lại',
    'feat.lead': 'Trước đây muốn an toàn bạn phải thêm hàng loạt bot phụ. Wuys Bot 2.1 gói gọn toàn bộ bộ bảo mật cùng kiểm duyệt, log, ticket, chào mừng và kinh tế/casino trong một bot duy nhất.',
    'feat.antinukeTitle': 'Anti Nuke',
    'feat.antinukeDesc': 'Chặn hành động xóa kênh/role hoặc ban/kick hàng loạt trước khi kẻ phá hoại kịp ra tay. Bật/tắt bằng <code style="font-family:var(--font-mono);color:#fff;">/config_security</code> và chỉnh ngưỡng ở <code style="font-family:var(--font-mono);color:#fff;">/security setup</code>.',
    'feat.antibotTitle': 'Anti Bot & Quét lỗ hổng',
    'feat.antibotDesc': 'Chặn bot lạ/độc hại, kiểm tra quyền nguy hiểm của role/kênh và tự động theo dõi danh sách đen.',
    'feat.verifyTitle': 'Xác minh CAPTCHA',
    'feat.verifyDesc': 'Yêu cầu thành viên mới vượt qua xác minh trước khi vào các kênh chính, kết hợp lọc tuổi tài khoản tối thiểu.',
    'feat.honeypotTitle': 'Enhanced Honeypot',
    'feat.honeypotDesc': 'Kênh bẫy tự đổi tên, hỗ trợ softban và cơ chế xử lý cả tài khoản admin/chủ server bị chiếm quyền.',
    'feat.modTitle': 'Kiểm duyệt & AutoMod',
    'feat.modDesc': 'Warn, timeout, kick, ban, xóa tin nhắn hàng loạt và bộ lọc từ cấm tự động xóa/cảnh cáo hoặc timeout 10 phút.',
    'feat.welcomeTitle': 'Chào mừng & Tạm biệt',
    'feat.welcomeDesc': 'Tùy chỉnh tin nhắn kèm GIF, tách riêng nội dung cho rời, kick và ban với <code style="font-family:var(--font-mono);color:#fff;">{user}</code> &amp; <code style="font-family:var(--font-mono);color:#fff;">{moderator}</code>.',
    'feat.ticketTitle': 'Ticket & Giveaway',
    'feat.ticketDesc': 'Kênh ticket riêng có nút Urgent, Đóng, Xóa, xuất transcript HTML và <code style="font-family:var(--font-mono);color:#fff;">/ticketcontroller</code> (kèm xác nhận), cùng giveaway quay lại nhanh.',
    'feat.econTitle': 'Kinh tế, Casino & Tic Tac Toe',
    'feat.econDesc': 'Hệ thống Wuys Coin có ví/ngân hàng, daily/work, 9 game casino (Blackjack, Slots, Penalty, Sweep 3×3, Dice, Highcard, 3 cây, Đua ngựa, Coinflip) cùng Tic Tac Toe với AI và lệnh meme.',
    'feat.voiceTitle': 'Voice JTC, Audio FX & Emoji',
    'feat.voiceDesc': 'Phòng Join-to-Create tự dọn, <code style="font-family:var(--font-mono);color:#fff;">/vcafk</code> tự kết nối lại, <code style="font-family:var(--font-mono);color:#fff;">/audio</code> FX đang chạy (8D, bassboost, ghost, tốc độ), emoji riêng và tải <code style="font-family:var(--font-mono);color:#fff;">.zip</code> hàng loạt.',

    // 2-Side Bot Comparison
    'vs.leftTitle': 'Trước: 12 Bot riêng lẻ',
    'vs.leftPill': 'Đã thay + Sắp có',
    'vs.rightTitle': 'Sau: Chỉ 2 Bot',
    'vs.rightPill': 'Gọn gàng',
    'vs.r.mimu': 'Tin nhắn chào mừng',
    'vs.r.authgg': 'Xác minh & anti-bot',
    'vs.r.carl': 'Ghi log & roles',
    'vs.r.dyno': 'Kiểm duyệt',
    'vs.r.rr': 'Nút tự nhận role',
    'vs.r.echo': 'Bảo mật server',
    'vs.r.rp': 'Chống raid',
    'vs.r.empy': 'Kênh voice JTC',
    'vs.r.count': 'Game đếm số',
    'vs.r.wc': 'Game nối từ',
    'vs.r.hp': 'Kênh bẫy',
    'vs.r.arcane': 'Cấp độ (Sắp có)',
    'vs.r.wuys': 'Thay thế trọn bộ 11 bot: Anti-Nuke, Honeypot (chặn cả admin & chủ server), Xác minh, Mod, Log, Ticket, Chào mừng, Giveaway, JTC, Nối từ, Kinh tế, Casino, Audio FX, Random & Đổi diện mạo miễn phí.',
    'vs.r.jockie': 'Phát nhạc trong kênh voice — thêm bao nhiêu bot nhạc tùy server của bạn cần.',
    'vs.f.all': 'Tất cả bot (18 vs 7)',
    'vs.f.useful': 'Bot hữu ích (12 bot Wuys Bot đã thay)',
    'vs.f.unnecessary': 'Bot không cần thiết (4 Jockie + OwO + ServerStats)',
    'vs.r.owo': 'Săn bắn, chiến đấu & giải trí',
    'vs.r.stats': 'Đếm thông số kênh',
    'vs.r.statsSoon': 'Sẽ được thay thế ở v2.2',
    'vs.leftFoot': '11 đã thay + 2 sắp có + 1 nhạc',
    'vs.leftCost': 'Nhiều dashboard & thu phí',
    'vs.rightFoot': '120 lệnh · Một bot duy nhất',
    'vs.rightCost': '0đ mãi mãi',

    // Bot Count Vote
    'vote.question': 'Bạn có nghĩ một server chỉ 2 bot tốt hơn server dùng 14 bot không? (một server cơ bản nhưng vẫn đầy đủ trải nghiệm)',
    'vote.yes': 'Có — 2 bot gọn gàng & tốt hơn',
    'vote.no': 'Không — Mình thích 14 bot riêng lẻ',

    // Replace 11 bots
    'rep.eyebrow': 'Gộp Bot',
    'rep.title': '14 đấu 2, Bạn chọn bên nào?',
    'rep.lead': 'Toàn bộ <strong>11 bot đã thay</strong> + <strong>2 sắp có</strong> + Jockie Music ở một bên — hay chỉ <strong>Wuys Bot + Jockie Music</strong> ở bên kia.',
    'rep.stackTitle': 'Bộ bot hiện tại của bạn',
    'rep.stackHint': 'Bấm vào từng bot để làm nổi bật phần thay thế bên phải:',
    'rep.recommended': '<strong>Combo đề xuất:</strong><br><strong>Wuys Bot</strong> (Bảo mật, Mod, Log, Ticket, Chào mừng, JTC, Kinh tế, Giải trí) + <strong>Jockie Music</strong> (thêm bao nhiêu bot nhạc tùy thích).',
    'rep.q.mimu': '$ Bạn thêm <s>Mimu</s> vì tin nhắn chào mừng đẹp?',
    'rep.a.mimu': '→ Wuys Bot làm được, thậm chí còn ngon hơn (/setwelcome, /setgoodbye).',
    'rep.q.authgg': '$ Bạn thêm <s>AuthGG</s> để xác minh và chặn bot lạ?',
    'rep.a.authgg': '→ Wuys Bot cũng có sẵn (/setup_verify + Anti Bot).',
    'rep.q.carl': '$ Bạn thêm <s>Carl-bot</s> để ghi log và reaction role?',
    'rep.a.carl': '→ Wuys Bot tích hợp cả hai (/logtoggle, /reactionrole).',
    'rep.q.rr': '$ Bạn thêm <s>Reaction Role</s> chỉ để tạo nút nhận role?',
    'rep.a.rr': '→ Wuys Bot làm được luôn, không cần bot phụ.',
    'rep.q.dyno': '$ Bạn thêm <s>Dyno</s> để kiểm duyệt thành viên?',
    'rep.a.dyno': '→ Wuys Bot lo trọn gói, lại còn thêm cả bảo mật.',
    'rep.q.echo': '$ Bạn thêm <s>ECHO</s> để bảo vệ server?',
    'rep.a.echo': '→ Wuys Bot có sẵn Anti-Nuke, Cách ly, Sao lưu &amp; Panic Mode.',
    'rep.q.rp': '$ Bạn thêm <s>RaidProtect</s> để chống raid và bảo mật?',
    'rep.a.rp': '→ Wuys Bot thay thế bằng Anti-Nuke, Anti-Bot, Xác minh, Lockdown &amp; Panic Mode.',
    'rep.q.empy': '$ Bạn thêm <s>EmpyManager</s> cho kênh voice Join-to-Create?',
    'rep.a.empy': '→ Wuys Bot có sẵn JTC (/setjtc, /vc panel) và tự dọn phòng trống.',
    'rep.q.count': '$ Bạn thêm <s>Counting</s> để chơi đếm số?',
    'rep.a.count': '→ Wuys Bot cũng làm được luôn.',
    'rep.q.hp': '$ Bạn thêm <s>Honeypot</s> để bẫy raider và spam bot?',
    'rep.a.hp': '→ Enhanced Honeypot xử lý cả admin và chủ server bị chiếm quyền.',
    'rep.q.wc': '$ Bạn thêm <s>Word Chain Bot Indently</s> để chơi nối từ?',
    'rep.a.wc': '→ Đã tích hợp sẵn (/wordchain setchannel, delchannel, setdifficulty easy/hard).',
    'rep.q.arcane': '$ Bạn thêm <s>Arcane</s> để làm cấp độ và rank?',
    'rep.a.arcane': '→ Sắp ra mắt.',
    'rep.q.stats': '$ Bạn thêm <s>ServerStats</s> để hiển thị kênh đếm thông số?',
    'rep.a.stats': '→ Sẽ được thay thế ở v2.2.',
    'rep.q.jockie': '$ Bạn cần phát nhạc trong kênh voice?',
    'rep.a.jockie': '→ Dùng kèm Jockie Music với Wuys Bot, thêm bao nhiêu bot nhạc tùy ý.',

    // Why Instead
    'why.eyebrow': 'Câu hỏi thực tế',
    'why.heading': 'Tại sao phải dùng <span id="replacedBotCycle" class="replaced-cycle">RaidProtect</span> khi bạn đã có Wuys Bot?',
    'why.lead': 'Ít bot hơn đồng nghĩa ít quyền phải quản lý hơn, nhật ký sạch hơn và không bao giờ mất phí cho những tính năng lẽ ra phải miễn phí.',
    'why.pill': 'Kiểm tra thực tế bảo mật',
    'why.bigQ': 'Honeypot / RaidProtect có chặn được Administrator và Chủ server như Wuys Bot không?',
    'why.bigA': 'Tuyệt đối KHÔNG.',
    'why.bigDesc': 'Khi tài khoản admin hoặc chủ server bị hack, đa số bot chỉ đứng nhìn. Enhanced Honeypot của Wuys Bot có sẵn <code class="cmd-tag">administrator_fallback=yes</code> và <code class="cmd-tag">owner_fallback=yes</code> — tự dọn tin nhắn gần đây và cảnh báo tức thì để không một tài khoản nào phá được server của bạn.',

    // Commands
    'cmd.eyebrow': 'Tra cứu lệnh đầy đủ',
    'cmd.title': 'Mọi lệnh, tìm kiếm tức thì',
    'cmd.lead': 'Toàn bộ <strong>120 lệnh công khai &amp; quản trị server</strong> thuộc 13 danh mục — kèm biến, mặc định, cooldown và quyền yêu cầu.',
    'cmd.searchPlaceholder': 'Tìm lệnh (ví dụ: /honeypot, blackjack, verify, backup, wc)...',
    'cmd.permAll': 'Mọi quyền',
    'cmd.permEveryone': 'Mọi người',
    'cmd.permStaff': 'Staff / Quản lý',
    'cmd.permAdmin': 'Quản trị viên',
    'cmd.permOwner': 'Chủ server',
    'cmd.deepTitle': 'Tham số cấu hình sâu & Phạm vi',
    'cmd.deepExcluded': 'Đã loại trừ 5 lệnh chỉ chủ bot (/adminpanel, /buymilk, /bot blacklist, /bot unblacklist, /random capcutuploader)',
    'cmd.deepHp': '/honeypot (11 biến)',
    'cmd.deepSec': '/security setup (8 biến)',
    'cmd.deepScopes': 'Phạm vi Whitelist & Biến chào mừng',

    // Customize
    'cust.eyebrow': 'Tùy chỉnh theo Server · 0đ',
    'cust.title': 'Biến Wuys Bot thành của riêng bạn, miễn phí',
    'cust.lead': 'Đa số bot thu phí hàng tháng để đổi biệt danh, avatar hoặc banner. Dùng <code class="cmd-tag">/customize</code> ở bất kỳ server nào để tùy chỉnh hoàn toàn miễn phí.',
    'cust.globalDefault': 'Mặc định toàn cầu',
    'cust.globalProfile': 'Wuys Bot#8194 · Hồ sơ chính thức',
    'cust.aboutLabel': 'Giới thiệu',
    'cust.aboutText': 'Bảo vệ server, kiểm duyệt, ghi log, ticket, kinh tế &amp; giải trí tất cả trong một. Luôn miễn phí.',
    'cust.globalIdentity': 'Diện mạo mặc định',
    'cust.default': 'Mặc định',
    'cust.override': 'Ghi đè theo Server · 0đ',
    'cust.customProfile': 'Wuys Bot#8194 · Đổi qua /customize',
    'cust.testLabel': 'Thử diện mạo của riêng bạn',
    'cust.uploadAv': 'Tải Avatar',
    'cust.uploadBn': 'Tải Banner',
    'cust.reset': 'Đặt lại',
    'cust.random': 'Ngẫu nhiên',
    'cust.livePreview': 'Xem trước trực tiếp',
    'cust.perMonth': '0đ / tháng',

    // Reviews
    'rev.eyebrow': 'Chủ Server',
    'rev.title': 'Được các cộng đồng tin dùng',
    'rev.lead': 'Phản hồi trực tiếp từ những chủ server đang chạy Wuys Bot mỗi ngày.',
    'rev.q1': '“Wuys Bot thật sự rất đáng dùng. Mình đã gắn bó từ bản 1.7, mọi thứ trong server gọn gàng hẳn sau khi thêm bot. Bản 2.0 làm mình rất yên tâm vì có thể kick luôn ECHO và giảm số bot trong server xuống còn 3.”',
    'rev.m1': 'Chủ server Altheris · 2.5k+ thành viên',
    'rev.q2': '“Điểm tuyệt nhất của Wuys Bot là mọi thứ đều gói gọn trong một bot: nhạc miễn phí không bắt vote và ping thấp, Tic Tac Toe vui với AI, casino và kinh tế có việc làm hằng ngày, lệnh meme tiếng Việt như checkgay, marry, slave cực hài, và trả lời dí dỏm mỗi khi tag bot. AFK và autoreply rất tiện, ticket mở nhanh có nút khẩn cấp, còn bảo mật và log thì khỏi lo vì bot tự dọn và cảnh báo hết.”',
    'rev.m2': 'Chủ server Achaotic',

    // Changelog
    'log.eyebrow': 'Lịch sử phiên bản',
    'log.title': 'Từ v1.0 đến v2.1',
    'log.lead': 'Bản cập nhật mới được phát hành khoảng mỗi <strong>7 đến 14 ngày</strong>.',
    'log.d0': '30/05/2026',
    'log.t0': 'Wuys Bot ra đời',
    'log.p0': 'Khởi nguồn như Dyno, Carl-bot và OwO gộp chung: giải trí, kinh tế và công cụ quản trị cơ bản.',
    'log.t1': 'Trở thành all-in-one',
    'log.p1': 'Mở rộng thêm reaction role, ticket, ghi log và hàng loạt lệnh meme tạo tiếng cười.',
    'log.t2': 'Honeypot Extra',
    'log.p2': 'Làm lại toàn bộ hệ thống chống raid với kênh bẫy và mức phạt tùy chỉnh.',
    'log.t3': 'Chào mừng & ticket tốt hơn',
    'log.p3': 'Thêm GIF chào mừng/tạm biệt, biến <code style="font-family:var(--font-mono);color:#fff;">{moderator}</code> và <code style="font-family:var(--font-mono);color:#fff;">/ticketcontroller</code>.',
    'log.t4': 'Voice & tiện ích ổn định hơn',
    'log.p4': 'Ra mắt <code style="font-family:var(--font-mono);color:#fff;">/vcafk</code> tự kết nối lại và <code style="font-family:var(--font-mono);color:#fff;">/gentempmail</code>.',
    'log.t5': 'Tái thiết với bảo mật',
    'log.p5': 'Anti Nuke, Anti Bot, xác minh CAPTCHA, Tic Tac Toe, nâng cấp Chào mừng/Tạm biệt, làm lại Giveaway, JTC &amp; Enhanced Honeypot, cùng hệ thống emoji riêng.',
    'log.d6': 'v2.1 · Bản hiện tại',
    'log.t6': 'Nối từ, Random & Audio FX',
    'log.p6': 'Thêm <code style="font-family:var(--font-mono);color:#fff;">/wordchain</code> (thay thế Word Chain Bot Indently), <code style="font-family:var(--font-mono);color:#fff;">/random</code> (CapCut template, Vietlott 6/45, xúc xắc, công thức nấu ăn, pfp, banner), Audio FX chạy thật và tách <code style="font-family:var(--font-mono);color:#fff;">/config_security</code> (bảng bật/tắt) + <code style="font-family:var(--font-mono);color:#fff;">/security setup</code>.',
    'log.vnTitle': 'Wuys Bot#1666 — Phiên bản tiếng Việt',
    'log.vnDesc': 'Bản tiếng Việt riêng biệt, được cập nhật cùng lịch 7–14 ngày với Wuys Bot#8194.',
    'log.vnPill': 'Cùng lõi 120 lệnh',

    // Free + Support + Dev
    'free.eyebrow': 'Không Paywall',
    'free.title': 'Luôn miễn phí. Mãi mãi.',
    'free.lead': 'Mọi tính năng của Wuys Bot đều miễn phí hôm nay và trong mọi bản cập nhật tương lai.',
    'free.b1': 'Đủ 120 lệnh',
    'free.b2': 'Tùy chỉnh tên, avatar &amp; banner',
    'free.b3': 'Mọi bản cập nhật sau này',
    'sup.eyebrow': 'Tùy chọn · Duy trì server',
    'sup.title': 'Ủng hộ Wuys Bot',
    'sup.lead': 'Nếu bạn muốn hỗ trợ nâng cấp hosting và đẩy nhanh các tính năng mới, mọi đóng góp đều rất trân quý.',
    'sup.intl': 'Quốc tế',
    'sup.instant': 'Tức thì',
    'sup.copy': 'Sao chép',
    'sup.bankTransfer': 'Chuyển khoản',
    'sup.copyAcct': 'Sao chép STK',
    'sup.qrTitle': 'Quét QR để ủng hộ',
    'dev.sub': 'Còn gọi là Wuys · Nguyễn Ngọc Quý',
    'dev.bio': 'Mình chuyên lập trình bot Discord và xây dựng Wuys Bot với một mục tiêu duy nhất: giúp server của bạn gọn gàng, an toàn và vui nhất có thể.',
    'launch.eyebrow': 'Sẵn sàng trong vài giây',
    'launch.title': 'Nâng cấp server Discord của bạn',
    'launch.lead': 'Mời Wuys Bot#8194 ngay — không cần dashboard phức tạp.',

    // Status Page
    'st.eyebrow': '<span class="eyebrow-dot" aria-hidden="true"></span> Giám sát trực tiếp',
    'st.title': 'Trạng thái <span class="grad">Hệ thống</span>',
    'st.lead': 'Kiểm tra trạng thái hoạt động thực tế cho <strong>Wuys Bot#8194</strong> và trang web chính thức <strong>wuysbot.cv</strong>.',
    'st.nextPing': 'Kiểm tra tiếp:',
    'st.refresh': 'Làm mới ngay',
    'st.botSub': 'Discord Bot · Endpoint được bảo vệ',
    'st.siteName': 'Website Chính',
    'st.latency': 'Độ trễ',
    'st.state': 'Tình trạng',
    'st.domain': 'Tên miền',
    'st.lastChecked': 'Kiểm tra lần cuối:',
    'st.autoEvery': 'Tự làm mới mỗi <strong>30s</strong>',
    'st.clearHist': 'Xóa lịch sử trình duyệt',
    'st.backHome': '← Về Trang chủ'
  };

  function getLang() {
    return localStorage.getItem(STORAGE_KEY) === 'vi' ? 'vi' : 'en';
  }

  function captureOriginals() {
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      if (!el.dataset.i18nEn) el.dataset.i18nEn = el.textContent;
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      if (!el.dataset.i18nEn) el.dataset.i18nEn = el.innerHTML;
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      if (!el.dataset.i18nEn) el.dataset.i18nEn = el.getAttribute('placeholder') || '';
    });
    if (!document.body.dataset.titleEn) {
      document.body.dataset.titleEn = document.title;
    }
  }

  function applyLang(lang) {
    document.documentElement.lang = lang;
    localStorage.setItem(STORAGE_KEY, lang);

    const isStatus = location.pathname.endsWith('status.html');
    document.title = lang === 'vi'
      ? (isStatus ? vi['page.title.status'] : vi['page.title.index'])
      : (document.body.dataset.titleEn || document.title);

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      el.textContent = lang === 'vi' && vi[key] ? vi[key] : (el.dataset.i18nEn || el.textContent);
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.dataset.i18nHtml;
      el.innerHTML = lang === 'vi' && vi[key] ? vi[key] : (el.dataset.i18nEn || el.innerHTML);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      el.setAttribute('placeholder', lang === 'vi' && vi[key] ? vi[key] : (el.dataset.i18nEn || ''));
    });

    document.querySelectorAll('.lang-toggle-btn').forEach((btn) => {
      btn.textContent = lang === 'vi' ? 'EN' : 'VI';
      btn.setAttribute('title', lang === 'vi' ? 'Switch to English' : 'Chuyển sang Tiếng Việt');
      btn.setAttribute('aria-label', lang === 'vi' ? 'Switch to English' : 'Chuyển sang Tiếng Việt');
    });

    listeners.forEach((fn) => {
      try { fn(lang); } catch { /* ignore */ }
    });
  }

  window.WUYS_I18N = {
    getLang,
    setLang(lang) { applyLang(lang === 'vi' ? 'vi' : 'en'); },
    toggle() { applyLang(getLang() === 'vi' ? 'en' : 'vi'); },
    onChange(fn) { listeners.add(fn); },
    t(enText, viText) { return getLang() === 'vi' ? viText : enText; }
  };

  captureOriginals();
  document.querySelectorAll('.lang-toggle-btn').forEach((btn) => {
    btn.addEventListener('click', () => window.WUYS_I18N.toggle());
  });

  if (getLang() === 'vi') applyLang('vi');
})();
