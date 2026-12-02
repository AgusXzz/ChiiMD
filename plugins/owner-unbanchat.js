let handler = async (m) => {
	global.db.data.chats[m.chat].isBanned = false;
	m.reply('Done!');
};
handler.help = ['فك_حظر_الدردشة']
handler.tags = ['مالك']
handler.command = /^(فك_حظر_الدردشة|unbanchat|ubnc)$/i
handler.owner = true;
handler.group = true;

export default handler;
