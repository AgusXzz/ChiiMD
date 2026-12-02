let handler = async (m, { text, conn }) => {
	if (!text) throw 'أدخل النص\n\nمثال:\n.برات نص تجريبي';
	try {
		const url = 'https://shinana-brat.hf.space/?text=' + encodeURIComponent(text);
		conn.sendSticker(m.chat, url, m);
	} catch (e) {
		console.error(e);
		m.reply('خطأ في برات، تبرع للمالك قريبًا');
	}
};

handler.help = ['برات']
handler.tags = ['ملصقات']
handler.command = /^(برات|brat)$/i
handler.register = true;

export default handler;
