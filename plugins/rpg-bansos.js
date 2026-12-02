let handler = async (m) => {
	try {
		const user = global.db.data.users[m.sender];
		const randomAku = Math.floor(Math.random() * 101);
		const randomKamu = Math.floor(Math.random() * 81);

		const now = Date.now();
		const cooldown = 604800000;
		const diff = now - user.lastbansos;
		const timers = clockString(cooldown - diff);

		if (diff < cooldown) return m.reply(`لقد قمت باختلاس مالي بالفعل!\nانتظر لمدة:\n${timers}\nحتى لا تمسك بك هيئة مكافحة الفساد`);
		if (randomAku > randomKamu) {
			m.reply('تم القبض عليك بعد اختلاس أموال الناس،\nوعليك دفع غرامة *Rp. 5.000.000* لتخرج من السجن');
			user.money -= 5000000;
			user.lastbansos = now;
		} else if (randomAku < randomKamu) {
			user.money += 2000000;
			m.reply('نجحت في اختلاس أموال الناس!\nحصلت على *Rp. 2.000.000*');
			user.lastbansos = now;
		} else {
			m.reply('لم تنجح في الاختلاس،\nلكنك لم تدخل السجن لأنك *دفعت رشوة لجهة معينة*.');
			user.lastbansos = now;
		}
	} catch (e) {
		console.error(e);
		m.reply('Error');
	}
};

handler.help = ['اختلاس']
handler.tags = ['مغامرات']
handler.command = /^(اختلاس|korupsi)$/i
handler.group = true;

export default handler;

function clockString(ms) {
	let d = isNaN(ms) ? '--' : Math.floor(ms / 86400000);
	let h = isNaN(ms) ? '--' : Math.floor(ms / 3600000) % 24;
	let m = isNaN(ms) ? '--' : Math.floor(ms / 60000) % 60;
	let s = isNaN(ms) ? '--' : Math.floor(ms / 1000) % 60;
	return ['\n' + d, ' *يوم*\n ', h, ' *ساعة*\n ', m, ' *دقيقة*\n ', s, ' *ثانية* '].map((v) => v.toString().padStart(2, 0)).join('');
}
