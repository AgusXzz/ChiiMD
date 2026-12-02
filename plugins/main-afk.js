let handler = async (m, { text }) => {
	let user = global.db.data.users[m.sender];
	user.afk = +new Date();
	user.afkReason = text;
	m.reply(`
  ${conn.getName(m.sender)} أصبح غائبًا الآن${text ? ': ' + text : ''}
  `);
};
handler.help = ['غياب [السبب]']
handler.tags = ['رئيسي']
handler.command = /^(غياب|afk)$/i

export default handler;
