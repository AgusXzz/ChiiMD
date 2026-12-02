let handler = async (m, { usedPrefix, command, text }) => {
	if (!text) throw `أين النص؟\n\nمثال:\n${usedPrefix + command} مرحبًا @user\n\n@user = الإشارة إلى عضو\n@subject = اسم المجموعة\n@desc = وصف المجموعة`;
	let chat = global.db.data.chats[m.chat];

	switch (command) {
		case 'تعيين_ترحيب':
		case 'setwelcome':
			chat.sWelcome = text;
			m.reply('✅ تم تعيين رسالة الترحيب:\n' + text);
			break;
		case 'تعيين_وداع':
		case 'setbye':
			chat.sBye = text;
			m.reply('✅ تم تعيين رسالة الوداع:\n' + text);
			break;
		case 'تعيين_ترقية':
		case 'setpromote':
			chat.sPromote = text;
			m.reply('✅ تم تعيين رسالة الترقية:\n' + text);
			break;
		case 'تعيين_تخفيض':
		case 'setdemote':
			chat.sDemote = text;
			m.reply('✅ تم تعيين رسالة التخفيض:\n' + text);
			break;
	}
};

handler.help = ['تعيين_ترحيب <النص>', 'تعيين_وداع <النص>', 'تعيين_ترقية <النص>', 'تعيين_تخفيض <النص>']
handler.tags = ['مجموعات']
handler.command = /^(تعيين_ترحيب|تعيين_وداع|تعيين_ترقية|تعيين_تخفيض|setwelcom|setbye|setpromote|setdemote)$/i
handler.group = true;
handler.admin = true;

export default handler;
