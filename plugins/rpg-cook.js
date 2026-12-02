let handler = async (m, { conn, args }) => {
	try {
		let user = global.db.data.users[m.sender];
		let type = (args[0] || '').toLowerCase();
	const arMap = { 'دجاج_مقلي': 'ayamgoreng', 'دجاج_مشوي': 'ayambakar', 'دجاج_بالحليب': 'oporayam', 'دجاج_بالكاري': 'gulaiayam', 'ستيك': 'steak', 'رندانغ': 'rendang', 'لحم_مشوي': 'babipanggang', 'سمك_مشوي': 'ikanbakar', 'سلور_مشوي': 'lelebakar', 'نيل_مشوي': 'nilabakar', 'باوال_مشوي': 'bawalbakar', 'جمبري_مشوي': 'udangbakar', 'حوت_مشوي': 'pausbakar', 'كابوريا_مشوية': 'kepitingbakar' };
	const typeAr = type;
	type = arMap[type] || type;
	const bahanAr = { ayam: 'دجاج', sapi: 'لحم بقر', babi: 'لحم', ikan: 'سمك', lele: 'سلور', nila: 'نيل', bawal: 'باوال', udang: 'جمبري', paus: 'حوت', kepiting: 'كابوريا', coal: 'فحم' };
	const arName = Object.fromEntries(Object.entries(arMap).map(([a, l]) => [l, a]));
		let count = args[1] ? Math.min(5, Math.max(1, parseInt(args[1]))) : 1;

		const menu = `\n▧ دجاج_مشوي ← 2 دجاج + 1 فحم\n▧ دجاج_مقلي ← 2 دجاج + 1 فحم\n▧ دجاج_بالحليب ← 2 دجاج + 1 فحم\n▧ دجاج_بالكاري ← 2 دجاج + 1 فحم\n\n▧ ستيك ← 2 لحم بقر + 1 فحم\n▧ رندانغ ← 2 لحم بقر + 1 فحم\n\n▧ لحم_مشوي ← 2 لحم + 1 فحم\n\n▧ سمك_مشوي ← 2 سمك + 1 فحم\n▧ سلور_مشوي ← 2 سلور + 1 فحم\n▧ نيل_مشوي ← 2 نيل + 1 فحم\n▧ باوال_مشوي ← 2 باوال + 1 فحم\n▧ جمبري_مشوي ← 2 جمبري + 1 فحم\n▧ حوت_مشوي ← 2 حوت + 1 فحم\n▧ كابوريا_مشوية ← 2 كابوريا + 1 فحم\n        `;

		let bahan, result;

		switch (type) {
			case 'ayambakar':
			case 'ayamgoreng':
			case 'oporayam':
			case 'gulaiayam':
				bahan = 'ayam';
				result = type;
				break;

			case 'steak':
			case 'rendang':
				bahan = 'sapi';
				result = type;
				break;

			case 'babipanggang':
				bahan = 'babi';
				result = type;
				break;

			case 'ikanbakar':
				bahan = 'ikan';
				result = type;
				break;

			case 'lelebakar':
				bahan = 'lele';
				result = type;
				break;

			case 'nilabakar':
				bahan = 'nila';
				result = type;
				break;

			case 'bawalbakar':
				bahan = 'bawal';
				result = type;
				break;

			case 'udangbakar':
				bahan = 'udang';
				result = type;
				break;

			case 'pausbakar':
				bahan = 'paus';
				result = type;
				break;

			case 'kepitingbakar':
				bahan = 'kepiting';
				result = type;
				break;

			default:
				return conn.reply(m.chat, menu, m);
		}

		if (user[bahan] < count * 2 || user.coal < count) return m.reply(`❗ المكونات غير كافية\nتحتاج: *${2 * count} ${bahanAr[bahan] || bahan}* و *${count} فحم*`);

		user[bahan] -= count * 2;
		user.coal -= count;

		user[result] += count;

		m.reply(m.chat, `✅ نجحت في طبخ *${count} ${arName[type] || typeAr}* 🍽️`, m);
	} catch (e) {
		console.log(e);
		m.reply('Error');
	}
};

handler.help = ['طبخ <الطعام> <العدد>']
handler.tags = ['مغامرات']
handler.command = /^(طبخ|masak|cook)$/i
handler.group = true;

export default handler;
