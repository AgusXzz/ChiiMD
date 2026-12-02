import axios from 'axios';

let handler = async (m, { usedPrefix, command, text }) => {
	if (!text) throw `الاستخدام: ${usedPrefix + command} كلمة البحث`;
	m.react('🔁');
	try {
		const res = await yts(text);
		const Audio = res.map((item) => ({
			title: item.title,
			description: `🕛 ${item.duration} | 👤 ${item.channel}`,
			id: `${usedPrefix}يوتيوب_صوت ${item.url}`,
		}));
		const Video = res.map((item) => ({
			title: item.title,
			description: `🕛 ${item.duration} | 👤 ${item.channel}`,
			id: `${usedPrefix}يوتيوب_فيديو ${item.url}`,
		}));

		conn.sendButton(
			m.chat,
			{
				text: `نتائج البحث عن "${text}"`,
				footer: global.namebot,
				buttons: [
					{
						name: 'single_select',
						buttonParamsJson: JSON.stringify({
							title: 'صوت (MP3)',
							sections: [
								{
									title: 'قائمة الصوتيات',
									rows: Audio,
								},
							],
						}),
					},
					{
						name: 'single_select',
						buttonParamsJson: JSON.stringify({
							title: 'فيديو (MP4)',
							sections: [
								{
									title: 'قائمة الفيديوهات',
									rows: Video,
								},
							],
						}),
					},
				],
				messageParamsJson: JSON.stringify({
					bottom_sheet: {
						list_title: 'تحميل من يوتيوب',
						button_title: 'اختر الصيغة',
						in_thread_buttons_limit: 1,
					},
				}),
			},
			{ quoted: m }
		);
	} catch (e) {
		return m.reply(e.message);
	}
};
handler.help = ['بحث_يوتيوب']
handler.tags = ['تحميل']
handler.command = /^(بحث_يوتيوب|yts|youtubesearch)$/i
handler.limit = true;

export default handler;

// Link Scrape: https://github.com/purujawa06-bot/Na-api/blob/main/lib/ytsearch.js
/**
 * Fungsi untuk mencari lagu di devers-en-geste.fr dan menampilkan Link YouTube
 * @param {string} query - Kata kunci pencarian
 */
async function yts(query) {
	if (!query) throw new Error('كلمة البحث مطلوبة.');
	const baseURL = 'https://www.devers-en-geste.fr/search';

	try {
		const response = await axios.get(baseURL, {
			params: {
				q: query,
			},
			headers: {
				Accept: 'application/json, text/javascript, */*; q=0.01',
				'X-Requested-With': 'XMLHttpRequest',
				'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121.0.0.0 Safari/537.36',
				Referer: 'https://www.devers-en-geste.fr/',
			},
		});

		const data = response.data;
		if (!data.items) return [];

		return data.items.map((item) => ({
			title: item.title,
			url: `https://www.youtube.com/watch?v=${item.id}`,
			videoId: item.id,
			channel: item.channelTitle,
			duration: item.duration,
			size: item.size,
			thumbnail: `https://i.ytimg.com/vi/${item.id}/hqdefault.jpg`,
		}));
	} catch (error) {
		throw new Error(error.message);
	}
}
