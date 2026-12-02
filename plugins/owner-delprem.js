let handler = async (m, { conn, text }) => {
	if (!text) throw 'أدخل رقمًا أو أشر إلى مستخدم.';
	let who;
	if (m.isGroup) {
		if (!m.mentionedJid) throw 'لم يتم ذكر أي مستخدم للحظر.';
		who = m.mentionedJid[0];
	} else {
		// Check if the input is a valid phone number
		let phoneNumber = text.replace(/[^0-9]/g, ''); // Remove non-numeric characters
		who = phoneNumber + '@s.whatsapp.net';
	}
	let users = global.db.data.users;
	if (users[who]) {
		users[who].premium = false;
		users[who].premiumTime = 0;
		conn.reply(m.chat, 'تم!', m);
	} else {
		throw 'المستخدم غير موجود.';
	}
};

handler.help = ['حذف_مميز']
handler.tags = ['مالك']
handler.command = /^(حذف_مميز|delprem(user)?)$/i
handler.owner = true;

export default handler;
