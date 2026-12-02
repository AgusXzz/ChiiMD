let handler = async (m) => {
	if (!m.quoted) return m.reply('ردّ على الصورة أو الفيديو الذي تريد رؤيته');
	if (m.quoted.mediaMessage[m.quoted?.mediaType]?.viewOnce) {
		let msg = await m.getQuotedObj()?.message;
		let type = Object.keys(msg)[0];
		let media = (await m.quoted?.download()) || (await m.getQuotedObj().download());
		if (!media) return m.reply('فشل تنفيذ الوسائط!');

		await conn.sendFile(m.chat, media, 'error.mp4', msg[type]?.caption || '', m);
	} else m.reply('هذه ليست رسالة عرض لمرة واحدة.');
};

handler.help = ['عرض_مرة_واحدة']
handler.tags = ['أدوات']
handler.command = /^(عرض_مرة_واحدة|rvo|read)/i
handler.register = true;

export default handler;
