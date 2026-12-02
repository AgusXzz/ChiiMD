let handler = async (m, { conn, args }) => {
	const angkaUser = args[0];
	const angkaValid = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

	if (!angkaUser || !angkaValid.includes(angkaUser)) return conn.reply(m.chat, '⚠️ أدخل رقمًا بين 0 و 9!\nمثال: #رقم 5', m);

	const angkaBot = pickRandom(angkaValid);
	const tebakanBenar = angkaUser === angkaBot;
	const bonus = tebakanBenar ? Math.floor(Math.random() * 201) + 100 : Math.floor(Math.random() * 100) + 1;

	global.db.data.users[m.sender].exp += bonus;

	let hasil = `\n*「 🎲 تخمين الرقم 」*\n\n🎯 رقمك : *${angkaUser}*\n🤖 رقم البوت  : *${angkaBot}*\n\n${tebakanBenar ? '✅ تخمينك **صحيح!**' : '❌ تخمينك **خاطئ!**'}\n🎁 حصلت على *+${bonus} خبرة!*\n`.trim();

	conn.reply(m.chat, hasil, m);
};

handler.help = ['رقم']
handler.tags = ['ترفيه']
handler.command = /^(رقم|angka)$/i

export default handler;

function pickRandom(list) {
	return list[Math.floor(Math.random() * list.length)];
}
