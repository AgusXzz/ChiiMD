let handler = async (m) => {
	global.db.data.chats[m.chat].isBanned = true;
	m.reply('Done!');
};
handler.help = ['حظر_الدردشة']
handler.tags = ['مالك']
handler.command = /^(حظر_الدردشة|banchat|bnc)$/i
handler.owner = true;
handler.group = true;
export default handler;
