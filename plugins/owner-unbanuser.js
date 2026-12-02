let handler = async (m, { text }) => {
	if (!text) throw 'من تريد حظره؟';
	let who;
	if (m.isGroup) who = m.mentionedJid[0];
	else who = m.chat;
	if (!who) throw 'Tag??';
	global.db.data.users[who].banned = false;
	m.reply('Success!');
};
handler.help = ['فك_حظر']
handler.tags = ['مالك']
handler.command = /^(فك_حظر|unban(user)?)$/i
handler.owner = true;

export default handler;
