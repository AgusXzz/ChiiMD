let handler = async (m, { conn }) => {
	let dapat = Math.floor(Math.random() * 100000);
	let who = m.mentionedJid[0];
	if (!who) throw 'أشر إلى الشخص الذي تريد سطوه';
	if (typeof db.data.users[who] == 'undefined') throw 'المستخدم غير موجود في قاعدة البيانات';
	let now = Date.now();
	let _timers = now - global.db.data.users[m.sender].lastrampok;
	let timers = clockString(3600000 - _timers);
	let users = global.db.data.users;
	if (now - global.db.data.users[m.sender].lastrampok > 3600000) {
		if (10000 > users[who].money) throw 'الشخص الذي أشرت إليه لا يملك مالًا\nألا تشفق عليه؟';
		users[who].money -= dapat;
		users[m.sender].money += dapat;
		global.db.data.users[m.sender].lastrampok = now;
		conn.reply(m.chat, `نجحت في سطو ماله وحصلت على Rp.${dapat}`, m);
	} else conn.reply(m.chat, `لقد سطوت واختبأت بنجاح، انتظر ${timers} للسطو مرة أخرى`, m);
};
handler.help = ['سطو']
handler.tags = ['مغامرات']
handler.command = /^(سطو|merampok|rob)$/i
handler.limit = true;
handler.group = true;

export default handler;

function clockString(ms) {
	let d = isNaN(ms) ? '--' : Math.floor(ms / 86400000);
	let h = isNaN(ms) ? '--' : Math.floor(ms / 3600000) % 24;
	let m = isNaN(ms) ? '--' : Math.floor(ms / 60000) % 60;
	let s = isNaN(ms) ? '--' : Math.floor(ms / 1000) % 60;
	return ['\n' + d, ' *يوم*\n ', h, ' *ساعة*\n ', m, ' *دقيقة*\n ', s, ' *ثانية* '].map((v) => v.toString().padStart(2, 0)).join('');
}
