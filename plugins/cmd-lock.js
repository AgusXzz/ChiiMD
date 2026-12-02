let handler = async (m, { command }) => {
	if (!m.quoted) throw 'قم بالرد على رسالة!';
	if (!m.quoted.fileSha256) throw 'بصمة SHA256 مفقودة';
	let sticker = db.data.sticker;
	let hash = m.quoted.fileSha256;
	if (!(hash in sticker)) throw 'البصمة غير موجودة في قاعدة البيانات';
	sticker[hash].locked = !/^(فتح|un)/i.test(command);
	m.reply('Done!');
};
handler.help = ['قفل_أمر', 'فتح_أمر'];
handler.tags = ['قاعدة'];
handler.command = /^(قفل_أمر|فتح_أمر|lockcmd|unlockcmd)$/i;

export default handler;
