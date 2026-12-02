let handler = async (m, { conn, text, participants }) => {
	conn.reply(m.chat, text, m, { mentions: participants.map((a) => a.id) });
};

handler.help = ['إخفاء_الإشاره']
handler.tags = ['مجموعات']
handler.command = /^(إخفاء_الإشاره|hidetag)$/i
handler.group = true;
handler.admin = true;

export default handler;
