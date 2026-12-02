let handler = async (m, { conn, usedPrefix, command, args, isOwner, isAdmin }) => {
	const isEnable = /^(تفعيل|true|enable|(turn)?on|1)$/i.test(command);
	const chat = global.db.data.chats[m.chat];
	const user = global.db.data.users[m.sender];
	const settings = global.db.data.settings[conn.user.jid];
	let type = (args[0] || '').toLowerCase();
	let isAll = false;
	let isUser = false;

	switch (type) {
		case 'ترحيب':
		case 'welcome':
			if (m.isGroup && !(isAdmin || isOwner)) return global.dfail('admin', m, conn);
			chat.welcome = isEnable;
			break;
		case 'كشف':
		case 'detect':
			if (m.isGroup && !(isAdmin || isOwner)) return global.dfail('admin', m, conn);
			chat.detect = isEnable;
			break;
		case 'مضاد_الحذف':
		case 'antidelete':
		case 'حذف':
		case 'delete':
			if (m.isGroup && !(isAdmin || isOwner)) return global.dfail('admin', m, conn);
			chat.delete = isEnable;
			break;
		case 'ترقية_تلقائية':
		case 'autolevelup':
			isUser = true;
			user.autolevelup = isEnable;
			break;
		case 'قراءة_تلقائية':
		case 'autoread':
			isAll = true;
			if (!isOwner) return global.dfail('owner', m, conn);
			settings.autoread = isEnable;
			break;
		case 'عام':
		case 'public':
			isAll = true;
			if (!isOwner) return global.dfail('owner', m, conn);
			settings.public = isEnable;
			break;
		case 'مجموعات_فقط':
		case 'gconly':
		case 'مجموعات_فقط_2':
		case 'grouponly':
			isAll = true;
			if (!isOwner) return global.dfail('owner', m, conn);
			settings.gconly = isEnable;
			break;
		case 'رفض_المكالمات':
		case 'anticall':
			isAll = true;
			if (!isOwner) return global.dfail('owner', m, conn);
			settings.anticall = isEnable;
			break;
		default:
			if (!/[01]/.test(command))
				return m.reply(
					`
*قائمة الخيارات القابلة للضبط:*

*للمستخدم:*
- ترقية_تلقائية

*لمشرف المجموعة:*
- ترحيب
- كشف
- مضاد_الحذف
${
	isOwner
		? `
*لمالك البوت:*
- قراءة_تلقائية
- عام
- رفض_المكالمات
- مجموعات_فقط
`
		: ''
}
*مثال على الاستخدام:*
- ${usedPrefix}تفعيل ترحيب
- ${usedPrefix}تعطيل ترحيب
`.trim()
				);
			throw false;
	}

	m.reply(`*${type}* تم *${isEnable ? 'تفعيله' : 'تعطيله'}* ${isAll ? 'للبوت' : isUser ? '' : 'لهذه المحادثة'}`);
};

handler.help = ['تفعيل', 'تعطيل'];
handler.tags = ['رئيسي'];
handler.command = /^(تفعيل|تعطيل|(en|dis)able|(true|false)|(turn)?(on|off)|[01])$/i;

export default handler;
