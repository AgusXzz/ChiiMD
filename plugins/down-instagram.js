let handler = async (m, { text, usedPrefix, command }) => {
	try {
		const input = m.quoted ? m.quoted.text : text;
		const regex = /(https?:\/\/(?:www\.)?instagram\.com\/(p|reel)\/[a-zA-Z0-9_-]+\/?)/;
		const parseUrl = input.match(regex)?.[0];

		if (!parseUrl) throw `# طريقة الاستخدام\n\n` + `> أدخل رابط إنستغرام لتحميل المحتوى\n\n` + `# مثال على الاستخدام\n` + `> *${usedPrefix + command} https://www.instagram.com/*`;

		const res = await igdl(parseUrl);

		if (res.error) throw 'فشل جلب المحتوى من إنستغرام~';

		const result = res.info;

		if (res.media_type === 'photo') {
			if (result.length > 1) {
				const medias = result.map((v) => ({
					image: {
						url: v.url,
					},
				}));

				await conn.sendAlbumMessage(m.chat, medias, { quoted: m });
			}

			if (result.length === 1) {
				conn.sendFile(m.chat, result[0].url, '', 'kyah', m);
			}
		} else {
			conn.sendFile(m.chat, result[0].url, '', 'kyah', m);
		}
	} catch (err) {
		console.error('خطأ إنستغرام:', err.message);
		m.reply('حدث خطأ أثناء جلب وسائط إنستغرام~');
	}
};

handler.help = ['إنستجرام']
handler.tags = ['تحميل']
handler.command = /^(إنستجرام|igdl|instagdramdl)$/i
handler.limit = true;

export default handler;

async function igdl(url) {
	const res = await fetch('https://vdraw.ai/api/v1/instagram/ins-info', {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
		},
		body: JSON.stringify({
			url,
			type: 'video',
		}),
	});

	if (!res.ok) {
		throw new Error(`HTTP error! Status: ${res.status}`);
	}

	const json = await res.json();
	return json?.data;
}
