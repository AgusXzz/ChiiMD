let handler = async (m) => {
	let total = Object.values(global.plugins).filter((v) => v.help && v.tags).length;
	conn.adReply(m.chat, `إجمالي ميزات البوت حاليًا: ${total}`, './media/thumbnail.jpg', m, { title: 'إجمالي حبي لك' });
};

handler.help = ['إجمالي_الميزات']
handler.tags = ['معلومات']
handler.command = ['إجمالي_الميزات', 'totalfitur']
export default handler;
