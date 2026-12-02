let confirm = {};

async function handler(m, { conn, args }) {
	if (m.sender in confirm) throw 'أنت في جلسة مقامرة بالفعل، انتظر حتى تنتهي!';

	try {
		let user = global.db.data.users[m.sender];
		let jumlah = args[0] && number(parseInt(args[0])) ? Math.max(parseInt(args[0]), 1) : /all/i.test(args[0]) ? Math.floor(user.money) : 1;

		if (user.money < jumlah) return m.reply('مالك لا يكفي!');

		confirm[m.sender] = {
			count: jumlah,
			timeout: setTimeout(() => {
				m.reply('انتهى الوقت! تم إلغاء المقامرة.');
				delete confirm[m.sender];
			}, 60_000),
		};

		conn.reply(m.chat, `هل أنت متأكد من المقامرة؟\n\n*الرهان:* ${jumlah}\nالوقت: 60 ثانية\nردّ بـ *نعم* للمتابعة، أو *لا* للإلغاء.`, m);
	} catch (e) {
		console.error(e);
		if (m.sender in confirm) {
			clearTimeout(confirm[m.sender].timeout);
			delete confirm[m.sender];
		}
		m.reply('حدث خطأ (تم الإلغاء).');
	}
}

handler.before = async (m) => {
	if (!(m.sender in confirm)) return;
	if (m.isBaileys) return;

	let session = confirm[m.sender];
	let user = global.db.data.users[m.sender];
	let txt = (m.msg?.selectedDisplayText || m.text || '').trim().toLowerCase();

	// Jawaban YA
	if (/^(iya|ya|y|yes)$/i.test(txt)) {
		clearTimeout(session.timeout);

		let taruhan = session.count;

		let bot = Math.ceil(Math.random() * 91);
		let kamu = Math.floor(Math.random() * 71);

		let status;
		let text;

		if (kamu > bot) {
			user.money += taruhan;
			status = 'Menang';
			text = `ربحت مبلغ *+${taruhan}*`;
		} else if (kamu < bot) {
			user.money -= taruhan;
			status = 'Kalah';
			text = `خسرت مبلغ *-${taruhan}*`;
		} else {
			let bonus = Math.floor(taruhan / 1.5);
			user.money += bonus;
			status = 'Seri';
			text = `ربحت *+${bonus}*`;
		}

		m.reply(
			`\n*البوت:*   ${bot}\n*أنت:* ${kamu}\n\nأنت *${status}*، ${text}\n            `.trim()
		);

		delete confirm[m.sender];
		return true;
	}

	// Jawaban TIDAK
	if (/^(tidak|n|no|ga|gak)$/i.test(txt)) {
		clearTimeout(session.timeout);
		delete confirm[m.sender];
		m.reply('Dibatalkan.');
		return true;
	}

	// Jika menjawab tapi bukan "iya/tidak", abaikan
};

handler.help = ['مقامرة']
handler.tags = ['مغامرات']
handler.command = /^(مقامرة|judi|bet)$/i

export default handler;

function number(x = 0) {
	x = parseInt(x);
	return !isNaN(x) && typeof x == 'number';
}
