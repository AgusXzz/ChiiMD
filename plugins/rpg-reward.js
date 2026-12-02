const rewardConfig = {
	harian: {
		cooldown: 86400000, // 1 hari
		lastKey: 'lastclaim',
		free: { exp: 500, money: 1000, limit: 5 },
		prem: { exp: 1000, money: 5000, limit: 10 },
	},

	mingguan: {
		cooldown: 604800000, // 7 hari
		lastKey: 'lastweekly',
		free: { exp: 2999, money: 7000, limit: 15 },
		prem: { exp: 4999, money: 14000, limit: 30 },
	},

	bulanan: {
		cooldown: 2592000000, // 30 hari
		lastKey: 'lastmonthly',
		free: { exp: 4999, money: 50000, limit: 30 },
		prem: { exp: 5999, money: 100000, limit: 50 },
	},
};

let handler = async (m, { command, isPrems }) => {
	const type = /استلام_يومي|harian|claim/i.test(command) ? 'harian' : /استلام_أسبوعي|mingguan|weekly/i.test(command) ? 'mingguan' : /استلام_شهري|monthly|bulanan/i.test(command) ? 'bulanan' : null;

	if (!type) return;

	const user = global.db.data.users[m.sender];
	const cfg = rewardConfig[type];

	const now = Date.now();
	const remaining = user[cfg.lastKey] + cfg.cooldown - now;

	if (remaining > 0) {
		return m.reply(`⏳ لقد استلمت *${type}* بالفعل.\n` + `انتظر *${formatTime(remaining)}* أخرى.`);
	}

	const reward = isPrems ? cfg.prem : cfg.free;

	user.exp += reward.exp;
	user.money += reward.money;
	user.limit += reward.limit;

	user[cfg.lastKey] = now;

	m.reply(`🎁 *مكافأة ${type.charAt(0).toUpperCase() + type.slice(1)}*\n` + `\n+ ${reward.exp} خبرة` + `\n+ ${reward.money} مال` + `\n+ ${reward.limit} رصيد`);
};

handler.help = ['إستلام_يومي', 'إستلام_أسبوعي', 'إستلام_شهري']
handler.tags = ['مغامرات']
handler.command = /^(إستلام_يومي|إستلام_أسبوعي|إستلام_شهري|harian|claim|mingguan|weekly|monthly|bulanan)$/i

export default handler;

function formatTime(ms) {
	let h = Math.floor(ms / 3600000);
	let m = Math.floor((ms % 3600000) / 60000);
	let s = Math.floor((ms % 60000) / 1000);

	return `${h} ساعة ${m} دقيقة ${s} ثانية`;
}
