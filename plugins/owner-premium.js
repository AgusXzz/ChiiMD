let handler = async (m, { args, usedPrefix, command }) => {
	let who;
	if (m.quoted) {
		who = m.quoted.sender;
	} else if (m.isGroup) {
		who = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : args[1] ? args[1] : false;
	} else if (args[1]) {
		who = args[1] + '@s.whatsapp.net';
	}

	if (!who) throw `من تريد تغيير حالة عضويته المميزة؟`;

	let user = db.data.users[who];

	switch (command) {
		case 'إضافة_مميز':
		case 'addprem':
		case 'tambahprem':
		case '+prem':
			if (!args[0]) throw `كم يومًا؟`;

			if (['دائم', 'permanen', 'permanent'].includes(args[0])) {
				user.premium = true;
				user.premiumTime = null;
				await m.reply(`✅ *تم* \n\n*الاسم:* ${user.name}\n*الحالة المميزة:* دائم\n*التاريخ:* ${new Date().toLocaleDateString()}`);
				await conn.reply(who, `✨ *معلومات العضوية المميزة*\n\n*الاسم:* ${user.name}\n*الحالة المميزة:* دائم\n*التاريخ:* ${new Date().toLocaleDateString()}`, null);
			} else {
				if (isNaN(args[0])) throw `⚠️ أرقام فقط!\n\nمثال:\n${usedPrefix + command} 30 @${m.sender.split`@`[0]}`;
				let txt = args[0];
				let jumlahHari = 86400000 * txt;

				let now = new Date();
				if (now < user.premiumTime) {
					user.premiumTime += jumlahHari;
				} else {
					user.premiumTime = now.getTime() + jumlahHari;
				}
				user.premium = true;

				let tanggalBerakhir = new Date(user.premiumTime).toLocaleDateString();

				await m.reply(`✅ *تم* \n\n*الاسم:* ${user.name}\n*المدة:* ${txt} يوم\n*البداية:* ${now.toLocaleDateString()}\n*النهاية:* ${tanggalBerakhir}`);
				await conn.reply(who, `✨ *معلومات العضوية المميزة*\n\n*الاسم:* ${user.name}\n*المدة:* ${txt} يوم\n*البداية:* ${now.toLocaleDateString()}\n*النهاية:* ${tanggalBerakhir}`, null);
			}
			break;

		case 'حذف_مميز':
		case 'delprem':
		case 'hapusprem':
		case '-prem':
			user.premium = false;
			user.premiumTime = 0;
			await m.reply(`⚠️ *تم* \n\n*الاسم:* ${user.name}\nتم حذف العضوية المميزة بتاريخ ${new Date().toLocaleDateString()}.`);
			await conn.reply(who, `✨ *معلومات العضوية المميزة*\n\n*الاسم:* ${user.name}\nتم حذف العضوية المميزة بتاريخ ${new Date().toLocaleDateString()}.`, null);
			break;

		default:
			throw `أمر غير صالح. استخدم إضافة_مميز أو حذف_مميز.`;
	}
};

handler.help = ['إضافة_مميز', 'حذف_مميز']
handler.tags = ['مالك']
handler.command = /^(إضافة_مميز|حذف_مميز|(add|tambah|\+|del|hapus|-)p(rem)?)$/i
handler.group = false;
handler.owner = true;

export default handler;
