let handler = async (m) => {
	let response = '• *الاشتراك المميز*\n\n';
	let totalPremium = 0;

	for (let user in global.db.data.users) {
		if (global.db.data.users[user].premium) {
			let number = user.split('@')[0];
			let name = global.db.data.users[user].name || '';
			let days = Math.abs(Math.floor((global.db.data.users[user].premiumTime - new Date()) / (24 * 60 * 60 * 1000)));
			let hours = Math.abs(Math.floor((global.db.data.users[user].premiumTime - new Date()) / (60 * 60 * 1000))) % 24;
			let minutes = Math.abs(Math.floor((global.db.data.users[user].premiumTime - new Date()) / (60 * 1000))) % 60;

			response += `∝───────•••───────\n◦  *${number}*\n•  ${name}\n*المدة المتبقية*: ${days} يوم ${hours} ساعة ${minutes} دقيقة\n∝───────•••───────\n`;

			totalPremium++;
		}
	}

	response += `┌  ◦  إجمالي المميزين : *${totalPremium}*\n`;
	response += '└  ◦  ترقية إلى مميز: *.مالك*';

	m.reply(response, m.from, {
		contextInfo: {
			mentionedJid: Object.keys(global.db.data.users).filter((jid) => global.db.data.users[jid].premium),
		},
	});
};

handler.help = ['قائمة_المميزين']
handler.command = /^(قائمة_المميزين|listprem(ium|iums)?)$/i
handler.tags = ['معلومات']

export default handler;
