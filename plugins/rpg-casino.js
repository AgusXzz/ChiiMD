let buatall = 1;
let handler = async (m, { conn, args, command, usedPrefix }) => {
	conn.casino = conn.casino ? conn.casino : {};
	if (m.chat in conn.casino) return m.reply('ما زال هناك من يلعب الكازينو هنا، انتظر حتى ينتهي!!');
	else conn.casino[m.chat] = true;
	if (args.length < 1) return conn.reply(m.chat, usedPrefix + command + ' <المبلغ>\n' + usedPrefix + command + ' 1000', m);
	try {
		let randomaku = `${Math.floor(Math.random() * 101)}`.trim();
		let randomkamu = `${Math.floor(Math.random() * 81)}`.trim(); //hehe Biar Susah Menang :v
		let Aku = randomaku * 1;
		let Kamu = randomkamu * 1;
		let count = args[0];
		count = count ? (/all/i.test(count) ? Math.floor(global.db.data.users[m.sender].exp / buatall) : parseInt(count)) : args[0] ? parseInt(args[0]) : 1;
		count = Math.max(1, count);
		if (global.db.data.users[m.sender].exp >= count * 1) {
			global.db.data.users[m.sender].exp -= count * 1;
			if (Aku > Kamu) {
				let caption = `*ك ا ز ي ن و*\n  \n*@${m.sender.split('@')[0]}*\n┗┅⭑ ${Kamu} نقطة\n*@${conn.user.jid.split('@')[0]}*\n┗┅⭑ ${Aku} نقطة\n\n*خسارة*\nخسرت ${count} مال`.trim();
				conn.reply(m.chat, caption, m, { mentions: conn.parseMention(caption) });
			} else if (Aku < Kamu) {
				let caption = `*ك ا ز ي ن و*\n    \n*@${m.sender.split('@')[0]}*\n┗┅⭑ ${Kamu} نقطة\n*@${conn.user.jid.split('@')[0]}*\n┗┅⭑ ${Aku} نقطة\n\n*فوز*\nحصلت على ${count * 2} مال`.trim();
				conn.reply(m.chat, caption, m, { mentions: conn.parseMention(caption) });
			} else {
				let caption = `*ك ا ز ي ن و*\n \n*@${m.sender.split('@')[0]}*\n┗┅⭑ ${Kamu} نقطة\n*@${conn.user.jid.split('@')[0]}*\n┗┅⭑ ${Aku} نقطة\n\n*تعادل*\nحصلت على ${count * 1}`.trim();
				conn.reply(m.chat, caption, m, { mentions: conn.parseMention(caption) });
			}
		} else conn.reply(m.chat, `مالك لا يكفي للكازينو، يرجى *.استلام* أولًا!`.trim(), m);
	} catch (e) {
		console.log(e);
		m.reply('Error!!');
	} finally {
		delete conn.casino[m.chat];
	}
};
handler.help = ['كازينو']
handler.tags = ['مغامرات']
handler.command = /^(كازينو|casino|csn)$/i
handler.group = true;
export default handler;
