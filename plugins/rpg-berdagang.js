let handler = async (m) => {
	const dapat = Math.floor(Math.random() * 5000);
	const who = m.mentionedJid[0];
	if (!who) throw 'أشر إلى من تريد التجارة معه';

	if (!global.db.data.users[who]) return m.reply('المستخدم غير موجود في قاعدة البيانات');

	const user = global.db.data.users[m.sender];
	const partner = global.db.data.users[who];

	const now = Date.now();
	const _timers = now - user.lastdagang;
	const timers = clockString(28800000 - _timers);

	if (now - user.lastdagang < 28800000) return m.reply(`لقد تاجرت بالفعل، انتظر ${timers} أخرى.`);

	if (partner.money < 5000) throw 'الطرف الآخر لا يملك رأس مال، الحد الأدنى 5000';
	if (user.money < 5000) throw 'أنت لا تملك رأس مال، الحد الأدنى 5000';

	partner.money -= dapat;
	user.money -= dapat;
	partner.lastdagang = now;
	user.lastdagang = now;

	m.reply(
		`\nيرجى الانتظار..\nأنت و@${who.split('@')[0]} تتاجران الآن...\nوضع الطرفان رأس المال: -${dapat}\n        `.trim()
	);

	setTimeout(() => {
		user.money += 15000;
		partner.money += 15000;

		m.reply(
			`\nتهانينا! ظهرت نتيجة التجارة الأولى.\n\nحصلت على +15000 (الإجمالي: ${user.money})\n@${who.split('@')[0]} حصل على +15000 (الإجمالي: ${partner.money})`
		);
	}, 3600000);

	setTimeout(() => {
		user.money += 15000;
		partner.money += 15000;

		m.reply(
			`\nتهانينا! ظهرت نتيجة التجارة الثانية.\n\nحصلت على +15000 (الإجمالي: ${user.money})\n@${who.split('@')[0]} حصل على +15000 (الإجمالي: ${partner.money})`
		);
	}, 7200000);
};

handler.help = ['تجارة']
handler.tags = ['مغامرات']
handler.command = /^(تجارة|berdagang)$/i
handler.register = true;
handler.group = true;

export default handler;

function clockString(ms) {
	let h = Math.floor(ms / 3600000);
	let m = Math.floor(ms / 60000) % 60;
	let s = Math.floor(ms / 1000) % 60;
	return [h, m, s].map((v) => v.toString().padStart(2, 0)).join(':');
}
