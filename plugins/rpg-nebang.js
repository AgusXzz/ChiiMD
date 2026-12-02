let handler = async (m, { conn, usedPrefix }) => {
	let user = global.db.data.users[m.sender];
	let __timers = new Date() - user.lastnebang;
	let penebang = conn.getName(m.sender);

	if (user.axe < 1) return m.reply('ليس لديك فأس بعد');
	if (user.stamina < 20) return m.reply(`طاقتك غير كافية\nيرجى تعبئتها باستخدام *${usedPrefix}أكل`);
	if (user.lastnebang > 10800000) throw m.reply(`ما زلت متعبًا\nيرجى الانتظار ${clockString(10800000 - __timers)} أخرى`);

	let hmsil1 = Math.floor(Math.random() * 300);
	let hmsil2 = Math.floor(Math.random() * 3000);
	let hmsil3 = Math.floor(Math.random() * 300);

	let jln = `\n🚶⬛⬛⬛⬛⬛⬛⬛⬛⬛\n⬛⬜⬜⬜⬛⬜⬜⬜⬛⬛\n⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛\n🌳🏘️🌳🌳  🌳 🏘️ 🌳🌳🌳\n\n${penebang} \nيبحث عن منطقة....\n`;

	let jln2 = `\n⬛⬛⬛⬛⬛⬛🚶⬛⬛⬛\n⬛⬜⬜⬜⬛⬜⬜⬜⬛⬛\n⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛\n🌳🏘️🌳🌳  🌳 🏘️ 🌳🌳🌳\n\n${penebang} \nأوشك على الوصول....\n`;

	let jln3 = `\n⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛\n⬛⬜⬜⬜⬛⬜⬜⬜⬛⬛\n⬛⬛⬛⬛⬛⬛⬛⬛⬛🚶\n🌳🏘️🌳🌳  🌳 🏘️ 🌳🌳🌳\n\n${penebang} \nبدأ القطع....\n`;

	let jln4 = `\n⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛\n⬛⬜⬜⬜⬛⬜⬜⬜⬛⬛\n⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛\n🏘️ 🏘️ 🚶\n\n${penebang}\nيستلم النتيجة....\n`;

	let hsl = `\n*نتيجة قطع ${penebang}*\n\nخشب: ${hmsil1}\nمال: ${hmsil2}\nخبرة: ${hmsil3}\n \n انخفضت طاقتك -20\n`;

	user.axedurability -= 5;
	user.stamina -= 20;
	user.money += hmsil2;
	user.kayu += hmsil1;
	user.exp += hmsil3;

	const { key } = await m.reply(`${penebang} يبحث عن منطقة للقطع.....`);

	setTimeout(() => {
		conn.reply(hsl, key);
	}, 27000);

	setTimeout(() => {
		m.edit(jln4, key);
	}, 25000);

	setTimeout(() => {
		m.edit(jln3, key);
	}, 20000);

	setTimeout(() => {
		m.edit(jln2, key);
	}, 15000);

	setTimeout(() => {
		m.edit(jln, key);
	}, 10000);

	user.lastnebang = Date.now();
};
handler.help = ['قطع_خشب']
handler.tags = ['مغامرات']
handler.command = /^(قطع_خشب|nebeng|menebang)$/i
handler.group = true;
export default handler;

function clockString(ms) {
	let d = isNaN(ms) ? '--' : Math.floor(ms / 86400000);
	let h = isNaN(ms) ? '--' : Math.floor(ms / 3600000) % 24;
	let m = isNaN(ms) ? '--' : Math.floor(ms / 60000) % 60;
	let s = isNaN(ms) ? '--' : Math.floor(ms / 1000) % 60;
	return ['\n' + d, ' *يوم*\n ', h, ' *ساعة*\n ', m, ' *دقيقة*\n ', s, ' *ثانية* '].map((v) => v.toString().padStart(2, 0)).join('');
}
