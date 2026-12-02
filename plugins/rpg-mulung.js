const timeout = 1800000; // 30 menit

let handler = async (m, { conn }) => {
	let user = global.db.data.users[m.sender];
	let now = Date.now();
	let wait = timeout - (now - user.lastmulung);
	if (now - user.lastmulung < timeout) throw `أنت متعب جدًا لجمع القمامة 😵\nانتظر *${clockString(wait)}* أخرى`;

	let botol = Math.floor(Math.random() * 100);
	let kaleng = Math.floor(Math.random() * 40);
	let kardus = Math.floor(Math.random() * 20);

	user.botol += botol;
	user.kaleng += kaleng;
	user.kardus += kardus;
	user.lastmulung = now;

	m.reply(`*نتيجة جمعك* :\n- زجاجات : *${botol}*\n- كراتين : *${kardus}*\n- علب : *${kaleng}*`);

	setTimeout(() => {
		conn.reply(m.chat, `♻️ حان وقت *الجمع مرة أخرى*!`, m);
	}, timeout);
};

handler.help = ['جمع_القمامه']
handler.tags = ['مغامرات']
handler.command = /^(جمع_القمامه|mulung)$/i
handler.group = true;

export default handler;

function clockString(ms) {
	let h = isNaN(ms) ? '--' : Math.floor(ms / 3600000) % 24;
	let m = isNaN(ms) ? '--' : Math.floor(ms / 60000) % 60;
	let s = isNaN(ms) ? '--' : Math.floor(ms / 1000) % 60;
	return ['\n' + h, ' *ساعة*\n ', m, ' *دقيقة*\n ', s, ' *ثانية* '].map((v) => v.toString().padStart(2, 0)).join('');
}
