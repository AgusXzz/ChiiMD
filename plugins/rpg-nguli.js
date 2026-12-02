let handler = async (m) => {
	if (new Date() - global.db.data.users[m.sender].lastnguli > 86400000) {
		global.db.data.users[m.sender].limit += 10;
		m.reply('_تهانينا، حصلت على +10 رصيد_');
		global.db.data.users[m.sender].lastnguli = Date.now();
	} else m.reply('لقد استلمت أجر اليوم بالفعل');
};
handler.help = ['عمل']
handler.tags = ['مغامرات']
handler.command = /^(عمل|nguli)$/i
handler.group = true;

export default handler;
