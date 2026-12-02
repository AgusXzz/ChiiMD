let handler = async (m, { command }) => {
	if (/^(رابط_المجموعة|linkgc)$/i.test(command)) {
		m.reply('https://chat.whatsapp.com/' + (await conn.groupInviteCode(m.chat)));
	}
	if (/^(إعادة_تعيين_الرابط|revoke)$/i.test(command)) {
		m.reply('تمت إعادة تعيين رابط المجموعة\n\nالرابط : https://chat.whatsapp.com/' + (await conn.groupRevokeInvite(m.chat)));
	}
};
handler.help = ['رابط_المجموعة', 'إعادة_تعيين_الرابط']
handler.tags = ['مجموعات']
handler.command = /^(رابط_المجموعة|إعادة_تعيين_الرابط|linkgc|revoke)$/i
handler.admin = true;
handler.group = true;
handler.botAdmin = true;

export default handler;
