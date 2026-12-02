let handler = async (m, { command, args }) => {
	let user = global.db.data.users[m.sender];
	let type = (args[0] || '').toLowerCase();
	const arMap = { 'دجاج_مقلي': 'ayamgoreng', 'دجاج_مشوي': 'ayambakar', 'دجاج_بالحليب': 'oporayam', 'دجاج_بالكاري': 'gulaiayam', 'ستيك': 'steak', 'رندانغ': 'rendang', 'لحم_مشوي': 'babipanggang', 'سمك_مشوي': 'ikanbakar', 'سلور_مشوي': 'lelebakar', 'نيل_مشوي': 'nilabakar', 'باوال_مشوي': 'bawalbakar', 'جمبري_مشوي': 'udangbakar', 'حوت_مشوي': 'pausbakar', 'كابوريا_مشوية': 'kepitingbakar' };
	type = arMap[type] || type;
	let _type = (args[1] || '').toLowerCase();
	const list = `\n╭──『 الطعام 』\n│• *دجاج_مشوي*\n│• *دجاج_مقلي*\n│• *رندانغ*\n│• *ستيك*\n│• *لحم_مشوي*\n│• *دجاج_بالكاري*\n│• *دجاج_بالحليب*\n│• *سمك_مشوي*\n│• *سلور_مشوي*\n│• *نيل_مشوي*\n│• *باوال_مشوي*\n│• *جمبري_مشوي*\n│• *حوت_مشوي*\n│• *كابوريا_مشوية*\n╰───────────────\n`.trim();
	//try {
	if (/^(أكل|makan|eat)$/i.test(command)) {
		const count = args[1] && args[1].length > 0 ? Math.min(99999999, Math.max(parseInt(args[1]), 1)) : !args[1] || args.length < 3 ? 1 : Math.min(1, count);
		switch (type) {
			case 'ayamgoreng':
				if (user.stamina < 100) {
					if (user.ayamgoreng >= count * 1) {
						user.ayamgoreng -= count * 1;
						user.stamina += 20 * count;
						conn.reply(m.chat, `هم هم`, m);
					} else conn.reply(m.chat, ` دجاجك المقلي غير كافٍ`, m);
				} else conn.reply(m.chat, `طاقتك ممتلئة بالفعل`, m);
				break;
			case 'ayambakar':
				if (user.stamina < 100) {
					if (user.ayambakar >= count * 1) {
						user.ayambakar -= count * 1;
						user.stamina += 20 * count;
						conn.reply(m.chat, `هم هم`, m);
					} else conn.reply(m.chat, ` دجاجك المشوي غير كافٍ`, m);
				} else conn.reply(m.chat, `طاقتك ممتلئة بالفعل`, m);
				break;
			case 'oporayam':
				if (user.stamina < 100) {
					if (user.oporayam >= count * 1) {
						user.oporayam -= count * 1;
						user.stamina += 20 * count;
						conn.reply(m.chat, `هم هم`, m);
					} else conn.reply(m.chat, ` دجاجك بالحليب غير كافٍ`, m);
				} else conn.reply(m.chat, `طاقتك ممتلئة بالفعل`, m);
				break;
			case 'rendang':
				if (user.stamina < 100) {
					if (user.rendang >= count * 1) {
						user.rendang -= count * 1;
						user.stamina += 20 * count;
						conn.reply(m.chat, `هم هم`, m);
					} else conn.reply(m.chat, ` الرندانغ لديك غير كافٍ`, m);
				} else conn.reply(m.chat, `طاقتك ممتلئة بالفعل`, m);
				break;
			case 'steak':
				if (user.stamina < 100) {
					if (user.steak >= count * 1) {
						user.steak -= count * 1;
						user.stamina += 20 * count;
						conn.reply(m.chat, `هم هم`, m);
					} else conn.reply(m.chat, ` الستيك لديك غير كافٍ`, m);
				} else conn.reply(m.chat, `طاقتك ممتلئة بالفعل`, m);
				break;
			case 'gulaiayam':
				if (user.stamina < 100) {
					if (user.gulaiayam >= count * 1) {
						user.gulaiayam -= count * 1;
						user.stamina += 20 * count;
						conn.reply(m.chat, `هم هم`, m);
					} else conn.reply(m.chat, ` دجاجك بالكاري غير كافٍ`, m);
				} else conn.reply(m.chat, `طاقتك ممتلئة بالفعل`, m);
				break;
			case 'babipanggang':
				if (user.stamina < 100) {
					if (user.babipanggang >= count * 1) {
						user.babipanggang -= count * 1;
						user.stamina += 20 * count;
						conn.reply(m.chat, `هم هم`, m);
					} else conn.reply(m.chat, ` اللحم المشوي لديك غير كافٍ`, m);
				} else conn.reply(m.chat, `طاقتك ممتلئة بالفعل`, m);
				break;
			case 'ikanbakar':
				if (user.stamina < 100) {
					if (user.ikanbakar >= count * 1) {
						user.ikanbakar -= count * 1;
						user.stamina += 20 * count;
						conn.reply(m.chat, `هم هم`, m);
					} else conn.reply(m.chat, ` السمك المشوي لديك غير كافٍ`, m);
				} else conn.reply(m.chat, `طاقتك ممتلئة بالفعل`, m);
				break;
			case 'lelebakar':
				if (user.stamina < 100) {
					if (user.lelebakar >= count * 1) {
						user.lelebakar -= count * 1;
						user.stamina += 20 * count;
						conn.reply(m.chat, `هم هم`, m);
					} else conn.reply(m.chat, ` السلور المشوي لديك غير كافٍ`, m);
				} else conn.reply(m.chat, `طاقتك ممتلئة بالفعل`, m);
				break;
			case 'nilabakar':
				if (user.stamina < 100) {
					if (user.nilabakar >= count * 1) {
						user.nilabakar -= count * 1;
						user.stamina += 20 * count;
						conn.reply(m.chat, `هم هم`, m);
					} else conn.reply(m.chat, ` سمك النيل المشوي لديك غير كافٍ`, m);
				} else conn.reply(m.chat, `طاقتك ممتلئة بالفعل`, m);
				break;
			case 'bawalbakar':
				if (user.stamina < 100) {
					if (user.bawalbakar >= count * 1) {
						user.bawalbakar -= count * 1;
						user.stamina += 20 * count;
						conn.reply(m.chat, `هم هم`, m);
					} else conn.reply(m.chat, ` الباوال المشوي لديك غير كافٍ`, m);
				} else conn.reply(m.chat, `طاقتك ممتلئة بالفعل`, m);
				break;
			case 'udangbakar':
				if (user.stamina < 100) {
					if (user.udangbakar >= count * 1) {
						user.udangbakar -= count * 1;
						user.stamina += 20 * count;
						conn.reply(m.chat, `هم هم`, m);
					} else conn.reply(m.chat, ` الجمبري المشوي لديك غير كافٍ`, m);
				} else conn.reply(m.chat, `طاقتك ممتلئة بالفعل`, m);
				break;
			case 'pausbakar':
				if (user.stamina < 100) {
					if (user.pausbakar >= count * 1) {
						user.pausbakar -= count * 1;
						user.stamina += 20 * count;
						conn.reply(m.chat, `هم هم`, m);
					} else conn.reply(m.chat, ` الحوت المشوي لديك غير كافٍ`, m);
				} else conn.reply(m.chat, `طاقتك ممتلئة بالفعل`, m);
				break;
			case 'kepitingbakar':
				if (user.stamina < 100) {
					if (user.kepitingbakar >= count * 1) {
						user.kepitingbakar -= count * 1;
						user.stamina += 20 * count;
						conn.reply(m.chat, `هم هم`, m);
					} else conn.reply(m.chat, ` الكابوريا المشوية لديك غير كافٍ`, m);
				} else conn.reply(m.chat, `طاقتك ممتلئة بالفعل`, m);
				break;
			default:
				conn.reply(m.chat, list, m);
		}
	}
};

handler.help = ['أكل']
handler.tags = ['مغامرات']
handler.register = true;
handler.group = true;
handler.command = /^(أكل|eat|makan)$/i
export default handler;
