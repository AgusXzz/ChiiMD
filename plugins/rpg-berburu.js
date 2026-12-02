let handler = async (m) => {
	const user = global.db.data.users[m.sender];
	const cooldown = 500000;
	const now = Date.now();
	const diff = now - user.lastberburu;

	if (diff < cooldown) return m.reply(`*يبدو أنك متعب جدًا*\n*يرجى الراحة لمدة* ${clockString(cooldown - diff)}`);

	const [rbrb1, rbrb2, rbrb3, rbrb4, rbrb5, rbrb6, rbrb7, rbrb8, rbrb9, rbrb10, rbrb11, rbrb12] = Array.from({ length: 12 }, () => Math.floor(Math.random() * 9) + 1);

	const hsl = `نتيجة الصيد\n\n 🐂 > ${rbrb1}              🐃 > ${rbrb7}\n 🐅 > ${rbrb2}              🐮 > ${rbrb8}\n 🐘 > ${rbrb3}              🐒 > ${rbrb9}\n 🐐 > ${rbrb4}              🐗 > ${rbrb10}\n 🐼 > ${rbrb5}              🐖 > ${rbrb11}\n 🐊 > ${rbrb6}              🐓 > ${rbrb12}\n\n*اكتب: .حظيرة لعرض النتيجة*\n`;

	user.banteng += rbrb1;
	user.harimau += rbrb2;
	user.gajah += rbrb3;
	user.kambing += rbrb4;
	user.panda += rbrb5;
	user.buaya += rbrb6;
	user.kerbau += rbrb7;
	user.sapi += rbrb8;
	user.monyet += rbrb9;
	user.babihutan += rbrb10;
	user.babi += rbrb11;
	user.ayam += rbrb12;

	m.reply('جارٍ البحث عن فريسة..');
	setTimeout(() => m.reply('وجدت فريسة وتنتظر الوقت المناسب للهجوم'), 14000);
	setTimeout(() => m.reply('بوووم، دخلت في مواجهة مهارات مع فريستك!'), 15000);
	setTimeout(() => m.reply('وهذا هو...\n\nلقد فزت في المواجهة، رغم أن فريستك استخدمت الخلود :v'), 18000);
	setTimeout(() => m.reply(hsl), 20000);

	user.lastberburu = now;
};

handler.help = ['صيد']
handler.tags = ['مغامرات']
handler.command = /^(صيد|berburu)$/i
handler.group = true;
export default handler;

function clockString(ms) {
	let d = isNaN(ms) ? '--' : Math.floor(ms / 86400000);
	let h = isNaN(ms) ? '--' : Math.floor(ms / 3600000) % 24;
	let m = isNaN(ms) ? '--' : Math.floor(ms / 60000) % 60;
	let s = isNaN(ms) ? '--' : Math.floor(ms / 1000) % 60;
	return ['\n' + d, ' *يوم*\n ', h, ' *ساعة*\n ', m, ' *دقيقة*\n ', s, ' *ثانية* '].map((v) => v.toString().padStart(2, 0)).join('');
}
