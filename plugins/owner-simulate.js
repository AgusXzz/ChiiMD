let handler = async (m, { conn, usedPrefix, command, args: [event] }) => {
	if (!event)
		return await conn.reply(
			m.chat,
			`مثال:\n${usedPrefix + command} ترحيب @user\n${usedPrefix + command} وداع @user\n${usedPrefix + command} ترقية @user\n${usedPrefix + command} تخفيض @user`.trim(),
			m
		);
	let part = m.mentionedJid[0] || m.sender;
	let act = false;
	m.reply(`*محاكاة ${event}...*`);
	switch (event.toLowerCase()) {
		case 'add':
		case 'invite':
		case 'welcome':
			act = 'add';
			break;
		case 'bye':
		case 'kick':
		case 'leave':
		case 'remove':
			act = 'remove';
			break;
		case 'promote':
			act = 'promote';
			break;
		case 'demote':
			act = 'demote';
			break;
		default:
			throw eror;
	}
	if (act)
		return conn.participantsUpdate({
			id: m.chat,
			participants: [{ id: part }],
			action: act,
			simulate: true,
		});
};
handler.help = ['محاكاة']
handler.tags = ['مالك']
handler.owner = true;

handler.command = /^(محاكاة|simulate|simulasi)$/i
export default handler;
