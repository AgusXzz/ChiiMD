import { canLevelUp, xpRange } from '../lib/levelling.js';

let handler = async (m) => {
	const name = conn.getName(m.sender);
	const user = global.db.data.users[m.sender];
	const { min, xp, max } = xpRange(user.level, global.multiplier);

	if (!canLevelUp(user.level, user.exp, global.multiplier)) {
		await conn.reply(m.chat, `المستوى ${name} ${user.level} (${user.exp - min}/${xp})\nينقص ${max - user.exp} EXP فقط!`.trim(), m);
	}

	let before = user.level * 1;

	while (canLevelUp(user.level, user.exp, global.multiplier)) {
		user.level++;
	}

	if (before !== user.level) {
		await conn.reply(m.chat, `${name} ارتفع مستواك!\n_${before}_ -> ${user.level}`.trim(), m);
	}
};

handler.help = ['ترقية_مستوى']
handler.tags = ['مستوى']
handler.command = /^(ترقية_مستوى|levelup)$/i

export default handler;
