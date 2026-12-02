const handler = async (m, { text, participants, groupMetadata, command }) => {
	const target = m.quoted ? m.quoted.sender : m.mentionedJid && m.mentionedJid[0] ? m.mentionedJid[0] : text ? text.replace(/[^0-9]/g, '') + '@s.whatsapp.net' : null;

	const cmd = ['إضافة', 'طرد', 'ترقية', 'تخفيض', 'add', 'kick', 'promote', 'demote'];

	if (cmd.includes(command) && !target) throw 'ردّ على أو أشر إلى من تريد معالجته.';

	const inGc = participants.some((v) => v.jid == target || v.id === target || v.phoneNumber === target);

	switch (command) {
		case 'إضافة':
		case 'add':
			{
				if (inGc) throw 'العضو موجود بالفعل في المجموعة!';
				const response = await conn.groupParticipantsUpdate(m.chat, [target], 'add');
				const jpegThumbnail = await conn.profilePictureUrl(m.chat, 'image', 'buffer');

				for (const participant of response) {
					const jid = participant.content.attrs.phone_number || participant.content.attrs.jid;
					const status = participant.status;

					if (status === '408') {
						m.reply(`لا يمكن إضافة @${jid.split('@')[0]}!\nربما غادر @${jid.split('@')[0]} هذه المجموعة مؤخرًا أو تم طرده`);
					} else if (status === '403') {
						const inviteCode = participant.content.content[0].attrs.code;
						const inviteExp = participant.content.content[0].attrs.expiration;
						await m.reply(`جارٍ دعوة @${jid.split('@')[0]} باستخدام رابط الدعوة...`);

						await conn.sendGroupV4Invite(m.chat, jid, inviteCode, inviteExp, groupMetadata.subject, 'دعوة للانضمام إلى مجموعة واتساب الخاصة بي', jpegThumbnail);
					}
				}
			}
			break;

		case 'طرد':
		case 'kick':
			if (!inGc) throw 'العضو غير موجود في المجموعة.';
			conn.groupParticipantsUpdate(m.chat, [target], 'remove');
			m.reply(`تم الطرد: @${target.split('@')[0]}`);
			break;

		case 'ترقية':
		case 'promote':
			if (!inGc) throw 'العضو ليس في المجموعة!';
			conn.groupParticipantsUpdate(m.chat, [target], 'promote');
			m.reply(`ترقية: @${target.split('@')[0]}`);
			break;

		case 'تخفيض':
		case 'demote':
			if (!inGc) throw 'العضو ليس في المجموعة!';
			conn.groupParticipantsUpdate(m.chat, [target], 'demote');
			m.reply(`تخفيض: @${target.split('@')[0]}`);
			break;

		case 'إغلاق_المجموعة':
		case 'closegc':
		case 'كتم':
		case 'mute':
			conn.groupSettingUpdate(m.chat, 'announcement');
			m.reply('تم إغلاق المجموعة (المشرفون فقط يمكنهم الكتابة).');
			break;

		case 'فتح_المجموعة':
		case 'opengc':
		case 'إلغاء_الكتم':
		case 'unmute':
			conn.groupSettingUpdate(m.chat, 'not_announcement');
			m.reply('تم فتح المجموعة (يمكن لجميع الأعضاء الكتابة).');
			break;

		default:
			return m.reply('أمر غير معروف.');
	}
};

handler.help = ['إضافة', 'طرد', 'ترقية', 'تخفيض', 'فتح_المجموعة', 'إغلاق_المجموعة']
handler.tags = ['مجموعات']
handler.command = /^(إضافة|طرد|ترقية|تخفيض|كتم|إلغاء_الكتم|فتح_المجموعة|إغلاق_المجموعة|add|kick|promote|demote|mute|unmute|opengc|closegc)$/i
handler.admin = true;
handler.group = true;
handler.botAdmin = true;

export default handler;
