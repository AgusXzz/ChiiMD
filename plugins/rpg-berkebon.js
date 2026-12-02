const timeout = 1800000; // 30 menit

let handler = async (m, { usedPrefix, conn }) => {
	const user = global.db.data.users[m.sender];

	const { bibitapel, bibitanggur, bibitmangga, bibitpisang, bibitjeruk } = user;

	if (!bibitapel || !bibitanggur || !bibitmangga || !bibitpisang || !bibitjeruk)
		return m.reply(
			`*تأكد من أن لديك جميع البذور*\n• بذور التفاح\n• بذور المانجو\n• بذور البرتقال\n• بذور الموز\n• بذور العنب\n\nمثال:\n${usedPrefix}متجر شراء بذور_مانجو 500`
		);

	const now = Date.now();
	const diff = user.lastberkebon + timeout;

	if (now < diff)
		return m.reply(`\nلقد زرعت من قبل.\nانتظر ${msToTime(diff - now)} أخرى.`);

	if (bibitmangga < 500) return m.reply(`بذور المانجو لديك أقل من *500*`);
	if (bibitapel < 500) return m.reply(`بذور التفاح لديك أقل من *500*`);
	if (bibitpisang < 500) return m.reply(`بذور الموز لديك أقل من *500*`);
	if (bibitjeruk < 500) return m.reply(`بذور البرتقال لديك أقل من *500*`);
	if (bibitanggur < 500) return m.reply(`بذور العنب لديك أقل من *500*`);

	const [pisangpoin, anggurpoin, manggapoin, jerukpoin, apelpoin] = Array.from({ length: 5 }, () => Math.floor(Math.random() * 500));

	user.pisang += pisangpoin;
	user.anggur += anggurpoin;
	user.mangga += manggapoin;
	user.jeruk += jerukpoin;
	user.apel += apelpoin;

	user.bibitapel -= 500;
	user.bibitanggur -= 500;
	user.bibitmangga -= 500;
	user.bibitpisang -= 500;
	user.bibitjeruk -= 500;

	user.tiketcoin += 1;
	user.lastberkebon = now;

	m.reply(`\nتهانينا ${conn.getName(m.sender)}!\nحصلت على:\n+${pisangpoin} موز\n+${manggapoin} مانجو\n+${anggurpoin} عنب\n+${jerukpoin} برتقال\n+${apelpoin} تفاح\n\n${usedPrefix}قائمة_الفواكه لعرض القائمة.`);

	setTimeout(() => {
		m.reply(`حان وقت الزراعة مجددًا 🌱`);
	}, timeout);
};

handler.help = ['زراعة']
handler.tags = ['مغامرات']
handler.command = /^(زراعة|berkebun)$/i
handler.group = true;

export default handler;

function msToTime(ms) {
	let s = Math.floor((ms / 1000) % 60);
	let m = Math.floor((ms / (1000 * 60)) % 60);
	let h = Math.floor((ms / (1000 * 60 * 60)) % 24);
	return `${h} ساعة ${m} دقيقة ${s} ثانية`;
}
