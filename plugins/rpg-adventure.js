let handler = async (m, { conn }) => {
	try {
		const user = global.db.data.users[m.sender];

		const cooldown = 3600000;
		const now = Date.now();

		const diff = now - user.lastadventure;
		const timers = clockString(cooldown - diff);

		if (user.health < 80)
			return m.reply(
				'تحتاج إلى 80 صحة على الأقل للمغامرة\nيمكنك استخدام الجرعة عبر *.علاج*\nإذا لم تكن لديك جرعة يمكنك الشراء عبر *.شراء جرعة (العدد)*'
			);

		if (diff < cooldown) return m.reply(`لقد خضت مغامرة اليوم بالفعل، استرح لمدة *${timers}*`);

		const health = Math.floor(Math.random() * 101);
		const exp = Math.floor(Math.random() * 10000);
		const uang = Math.floor(Math.random() * 100000);
		const trash = Math.floor(Math.random() * 10000);
		const emerald = Math.floor(Math.random() * 100);

		const _potion = makeInt('rand', 3);
		const _sampah = makeInt('anu', 50);
		const _diamond = makeInt('anu', 10);
		const _common = makeInt('anu', 3);
		const _uncommon = makeInt('rand', 4);
		const _mythic = makeInt('rand', 5, 3);
		const _legendary = makeInt('rand', 5, 3);

		const potion = pickRandom(_potion);
		const sampah = pickRandom(_sampah);
		const diamond = pickRandom(_diamond);
		const common = pickRandom(_common);
		const uncommon = pickRandom(_uncommon);
		const mythic = pickRandom(_mythic);
		const legendary = pickRandom(_legendary);

		const itemrand = [`*${mythic} صندوق أسطوري نادر*`, `*${legendary} صندوق أسطوري شديد الندرة*`];

		const str = `\nانخفضت صحتك بمقدار -${health}، لأنك خضت مغامرة وحاربت ${pickRandom(['عملاق', 'دب', 'نمر', 'فهد', 'شيطان'])} لكنك حصلت على:\n\n*الخبرة:* ${exp} \n*المال:* ${uang}\n*الألماس:* ${diamond}\n*الزمرد:* ${emerald}\n*القمامة:* ${sampah}\n${potion == 0 ? '' : '*جرعة:* ' + potion}\n${common == 0 ? '' : '*صندوق عادي:* ' + common}\n${uncommon == 0 ? '' : '*صندوق غير عادي:* ' + uncommon}\n\nوحصلت أيضًا على ${itemrand}\n`.trim();

		conn.adReply(m.chat, str, 'https://c4.wallpaperflare.com/wallpaper/755/258/362/action-adventure-anime-chronicles-wallpaper-preview.jpg', m);

		user.health -= health;
		user.exp += exp;
		user.money += uang;
		user.potion += potion;
		user.diamond += diamond;
		user.emerald += emerald;
		user.trash += trash;
		user.common += common;
		user.uncommon += uncommon;
		user.mythic += mythic;
		user.legendary += legendary;
		user.lastadventure = now;
	} catch (e) {
		console.error(e);
		m.reply('Error');
	}
};

handler.help = ['مغامرة']
handler.tags = ['مغامرات']
handler.command = /^(مغامرة|petualang|adventure)$/i
handler.group = true;

export default handler;

function makeInt(type, total, maxNumber = 3) {
	if (type === 'anu') {
		return Array.from({ length: total }, (_, i) => i + 1);
	}

	if (type === 'rand') {
		return Array.from({ length: total }, () => Math.floor(Math.random() * maxNumber) + 1);
	}
}

function pickRandom(list) {
	return list[Math.floor(Math.random() * list.length)];
}

function clockString(ms) {
	let d = isNaN(ms) ? '--' : Math.floor(ms / 86400000);
	let h = isNaN(ms) ? '--' : Math.floor(ms / 3600000) % 24;
	let m = isNaN(ms) ? '--' : Math.floor(ms / 60000) % 60;
	let s = isNaN(ms) ? '--' : Math.floor(ms / 1000) % 60;
	return ['\n' + d, ' *يوم*\n ', h, ' *ساعة*\n ', m, ' *دقيقة*\n ', s, ' *ثانية* '].map((v) => v.toString().padStart(2, 0)).join('');
}
