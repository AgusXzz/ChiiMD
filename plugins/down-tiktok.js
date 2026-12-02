let handler = async (m, { text, usedPrefix, command }) => {
	try {
		const input = m.quoted ? m.quoted.text : text;
		const regex = /(https:\/\/(vt|vm)\.tiktok\.com\/[^\s]+|https:\/\/www\.tiktok\.com\/@[\w.-]+\/video\/\d+)/;

		const parseUrl = input.match(regex)?.[0];
		if (parseUrl) {
			m.react('🔁');
			let res = await (await fetch(`https://www.tikwm.com/api/?url=${parseUrl}&hd=1`)).json();
			if (!res || !res.data) throw 'فشل جلب البيانات من تيك توك، جرّب رابطًا آخر أو حاول لاحقًا.';

			let data = res.data;
			await m.reply(`# *تحميل من تيك توك*\n\n> *العنوان*: ${data.title}\n> *المنطقة*: ${data.region}\n> *المدة*: ${formatDuration(data.duration)}\n> *المشاهدات*: ${formatNumber(data.play_count)}\n> *التعليقات*: ${formatNumber(data.comment_count)}\n> *المشاركات*: ${formatNumber(data.share_count)}\n> *الرافع*: ${data.author.nickname || data.author.unique_id}\n\nجارٍ الإرسال.....`);

			if (data.images && data.images.length > 0) {
				if (data.images.length < 2) {
					for (let img of data.images) {
						await conn.sendFile(m.chat, img, '', '', m);
					}
				} else {
					let media = data.images.map((img) => ({
						image: { url: img },
					}));
					await conn.sendAlbumMessage(m.chat, media, { quoted: m });
				}
			} else {
				await conn.sendFile(m.chat, data.play, '', '', m);
			}

			if (data.music_info.play) {
				await conn.sendMessage(
					m.chat,
					{
						audio: { url: data.music_info.play },
						mimetype: 'audio/mpeg',
						fileName: `${data.title}.mp3`,
					},
					{ quoted: m }
				);
			} else {
				m.reply('لم يتم العثور على الموسيقى، سيتم إرسال الوسائط فقط.');
			}
		} else if (input) {
			let search = await (await fetch(`https://www.tikwm.com/api/feed/search?keywords=${input}&count=1&cursor=0&web=1&hd=1`)).json();
			let video = search?.data?.videos[0];
			if (!video) throw `لم يتم العثور على فيديو لبحث "${input}".`;

			let caption = `# *مشغل تيك توك*\n\n> *العنوان:* ${video.title}\n> *المنطقة:* ${video.region}\n> *المدة:* ${formatDuration(video.duration)}\n> *المشاهدات:* ${formatNumber(video.play_count)}\n> *التعليقات:* ${formatNumber(video.comment_count)}\n> *المشاركات:* ${formatNumber(video.share_count)}\n> *الرافع:* ${video.author.nickname || video.author.unique_id}\n`.trim();
			conn.sendFile(m.chat, 'https://www.tikwm.com' + video.play, '', caption, m);
		} else {
			let cmd = usedPrefix + command;
			m.reply(`*تحميل من تيك توك*\n> _*• بحث:*_ \`${cmd} [كلمة]\`\n> _*• تحميل:*_ \`${cmd} [رابط]\`\n\n*مثال:*\n> *• ${cmd}* cosplayer\n> *• ${cmd}* \`https://vt.tiktok.com/xxxxx\``);
		}
	} catch (err) {
		console.error(err);
		return m.reply('حدث خطأ أثناء معالجة الطلب');
	}
};

handler.help = ['تيك_توك']
handler.tags = ['تحميل']
handler.command = /^(تيك_توك|ttdl|tiktok|tt|tiktokdl)$/i
handler.limit = true;

export default handler;

function formatNumber(number) {
	return number.toLocaleString();
}

function formatDuration(seconds) {
	if (!seconds) return '00:00';
	const m = Math.floor(seconds / 60)
		.toString()
		.padStart(2, '0');
	const s = Math.floor(seconds % 60)
		.toString()
		.padStart(2, '0');
	return `${m}:${s}`;
}
