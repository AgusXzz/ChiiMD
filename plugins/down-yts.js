import { piped, formatDuration } from './down-ytmp3.js';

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

async function yts(query) {
        if (!query) throw new Error('كلمة البحث مطلوبة.');

        const data = await piped(`/search?q=${encodeURIComponent(query)}&filter=videos`);
        const items = (data.items || []).filter((item) => String(item.url || '').includes('watch?v=')).slice(0, 10);

        if (!items.length) return [];

        return items.map((item) => ({
                title: item.title,
                url: `https://www.youtube.com${item.url}`,
                videoId: item.url.split('v=')[1],
                channel: item.uploaderName,
                duration: formatDuration(item.duration),
                thumbnail: item.thumbnail,
        }));
}
