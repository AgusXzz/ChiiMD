let handler = async (m, { text }) => {
	let q = m.quoted ? m.quoted : m;
	let mime = (q.msg || q).mimetype || '';

	if (/image|video|webp/.test(mime)) {
		if ((q.msg?.seconds || q.seconds) > 10) {
			return m.reply('يجب أن يكون الفيديو أقل من 10 ثوانٍ.');
		}

		let media = await q.download();
		let exif;
		if (text) {
			const [packname, author] = text.split(/[,|\-+&]/);
			exif = { packName: packname || '', packPublish: author || '' };
		}
		conn.sendSticker(m.chat, media, m, exif);
	} else {
		m.reply('أرسل أو ردّ على وسائط لتحويلها إلى ملصق.');
	}
};

handler.help = ['ملصق']
handler.tags = ['ملصقات']
handler.command = /^(ملصق|s(tic?ker)?(gif)?)$/i
handler.register = true;

export default handler;
