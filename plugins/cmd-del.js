let handler = async (m) => {
	let hash;
	if (m.quoted && m.quoted.fileSha256) hash = m.quoted.fileSha256;
	if (!hash) throw `لا توجد بصمة (hash)`;
	let sticker = global.db.data.sticker;
	if (sticker[hash] && sticker[hash].locked) throw 'لا تملك صلاحية حذف أمر هذا الملصق';
	delete sticker[hash];
	m.reply(`Berhasil!`);
};

handler.help = ['حذف_أمر'];
handler.tags = ['قاعدة'];
handler.command = ['حذف_أمر','delcmd'];

export default handler;
