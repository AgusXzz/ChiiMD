let handler = async (m, { text, usedPrefix, command }) => {
	if (!m.quoted) throw `ردّ على الملصق بالأمر *${usedPrefix + command}*`;
	if (!m.quoted.fileSha256) throw 'بصمة SHA256 مفقودة';
	if (!text) throw `الاستخدام:\n${usedPrefix + command} <النص>\n\nمثال:\n${usedPrefix + command} تجربة`;
	let sticker = db.data.sticker;
	let hash = m.quoted.fileSha256;
	if (sticker[hash] && sticker[hash].locked) throw 'لا تملك صلاحية تعديل أمر هذا الملصق';
	sticker[hash] = {
		text,
		mentionedJid: m.mentionedJid,
		creator: m.sender,
		at: Date.now(),
		locked: false,
	};
	m.reply(`تم بنجاح!`);
};

handler.help = ['تعيين_أمر <النص>'];
handler.tags = ['قاعدة'];
handler.command = ['تعيين_أمر','setcmd'];

export default handler;
