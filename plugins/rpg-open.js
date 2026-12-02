const rewards = {
	common: {
		money: 101,
		exp: 201,
		trash: 11,
		potion: [0, 1, 0, 1, 0, 0, 0, 0, 0],
		common: [0, 1, 0, 1, 0, 0, 0, 0, 0, 0],
		uncommon: [0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
	},
	uncommon: {
		money: 201,
		exp: 401,
		trash: 31,
		potion: [0, 1, 0, 0, 0, 0, 0],
		diamond: [0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
		common: [0, 1, 0, 0, 0, 0, 0, 0],
		uncommon: [0, 1, 0, 0, 0, 0, 0, 0, 0, 0],
		mythic: [0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
		wood: [0, 1, 0, 0, 0, 0],
		rock: [0, 1, 0, 0, 0, 0],
		string: [0, 1, 0, 0, 0, 0],
	},
	mythic: {
		money: 301,
		exp: 551,
		trash: 61,
		potion: [0, 1, 0, 0, 0, 0],
		emerald: [0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
		diamond: [0, 1, 0, 0, 0, 0, 0, 0, 0, 0],
		gold: [0, 1, 0, 0, 0, 0, 0, 0, 0],
		iron: [0, 1, 0, 0, 0, 0, 0, 0],
		common: [0, 1, 0, 0, 0, 0],
		uncommon: [0, 1, 0, 0, 0, 0, 0, 0],
		mythic: [0, 1, 0, 0, 0, 0, 0, 0, 0, 0],
		legendary: [0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
		pet: [0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
		wood: [0, 1, 0, 0, 0],
		rock: [0, 1, 0, 0, 0],
		string: [0, 1, 0, 0, 0],
	},
	legendary: {
		money: 401,
		exp: 601,
		trash: 101,
		potion: [0, 1, 0, 0, 0],
		emerald: [0, 1, 0, 0, 0, 0, 0, 0, 0, 0],
		diamond: [0, 1, 0, 0, 0, 0, 0, 0, 0],
		gold: [0, 1, 0, 0, 0, 0, 0, 0],
		iron: [0, 1, 0, 0, 0, 0, 0],
		common: [0, 1, 0, 0],
		uncommon: [0, 1, 0, 0, 0, 0],
		mythic: [0, 1, 0, 0, 0, 0, 0, 0, 0],
		legendary: [0, 1, 0, 0, 0, 0, 0, 0, 0, 0],
		pet: [0, 1, 0, 0, 0, 0, 0, 0, 0, 0],
		wood: [0, 1, 0, 0],
		rock: [0, 1, 0, 0],
		string: [0, 1, 0, 0],
	},
	// pet: {
	//     petFood: [0, 1, 0, 0, 0],
	//     anjing: [],
	// }
};
let handler = async (m, { command, args, usedPrefix }) => {
	let user = global.db.data.users[m.sender];
	let listCrate = Object.fromEntries(Object.entries(rewards).filter(([v]) => v && v in user));
	const crateNames = { common: 'صندوق عادي', uncommon: 'صندوق غير عادي', mythic: 'صندوق أسطوري', legendary: 'صندوق نادر', diamond: 'ألماس', emerald: 'زمرد', pet: 'حيوان أليف' };
	let info = `
استخدم الصيغة *${usedPrefix}${command} [الصندوق] [العدد]*
مثال: *${usedPrefix}${command} صندوق_عادي 10*

قائمة الصناديق: 
${Object.keys(listCrate)
	.map((v) =>
		`
${rpg.emoticon(v)}${crateNames[v] || v}
`.trim()
	)
	.join('\n')}
`.trim();
	let type = (args[0] || '').toLowerCase();
	const arMap = { 'صندوق_عادي': 'common', 'صندوق_غير_عادي': 'uncommon', 'صندوق_أسطوري': 'mythic', 'صندوق_نادر': 'legendary', 'ألماس': 'diamond', 'زمرد': 'emerald' };
	type = arMap[type] || type;
	let count = Math.floor(isNumber(args[1]) ? Math.min(Math.max(parseInt(args[1]), 1), Number.MAX_SAFE_INTEGER) : 1) * 1;
	if (!(type in listCrate)) return m.reply(info);
	if (user[type] < count)
		return m.reply(
			`
*الصناديق* غير موجودة، لديك فقط ${user[type]} *${crateNames[type] || type}*
اكتب *${usedPrefix}شراء ${type} ${count - user[type]}* للشراء
`.trim()
		);
	// TODO: add pet crate
	// if (type !== 'pet')
	let crateReward = {};
	for (let i = 0; i < count; i++)
		for (let [reward, value] of Object.entries(listCrate[type]))
			if (reward in user) {
				const total = value.getRandom();
				if (total) {
					user[reward] += total * 1;
					crateReward[reward] = (crateReward[reward] || 0) + total * 1;
				}
			}
	user[type] -= count * 1;
	m.reply(
		`
فتحت *${count}* من ${crateNames[type] || type} وحصلت على
${Object.keys(crateReward)
	.filter((v) => v && crateReward[v] && !/legendary|pet|mythic|diamond|emerald/i.test(v))
	.map((reward) =>
		`
*${reward}:* ${crateReward[reward]}
`.trim()
	)
	.join('\n')}
`.trim()
	);
	let diamond = crateReward.diamond,
		mythic = crateReward.mythic,
		pet = crateReward.pet,
		legendary = crateReward.legendary,
		emerald = crateReward.emerald;
	if (mythic || diamond)
		m.reply(
			`
تهانينا، حصلت على ${diamond ? `*${diamond} Diamond*` : ''}${diamond && mythic ? 'و' : ''}${mythic ? `*${mythic}* Mythic` : ''}
`.trim()
		);
	if (pet || legendary || emerald)
		m.reply(
			`
تهانينا، حصلت على ${pet ? `*${pet}* Pet` : ''}${pet && legendary && emerald ? '، ' : (pet && legendary) || (legendary && emerald) || (emerald && pet) ? 'و' : ''}${legendary ? `*${legendary}* Legendary` : ''}${pet && legendary && emerald ? 'و' : ''}${emerald ? `*${emerald}* Emerald` : ''}
`.trim()
		);
};
handler.help = ['فتح_صناديق'];
handler.tags = ['مغامرات'];
handler.command = /^(فتح_صناديق|open|buka|gacha)$/i;

export default handler;

function isNumber(number) {
	if (!number) return number;
	number = parseInt(number);
	return typeof number == 'number' && !isNaN(number);
}
