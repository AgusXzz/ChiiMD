let handler = async (m, { conn, args, participants }) => {
	let users = Object.entries(global.db.data.users).map(([key, value]) => {
		return { ...value, jid: key };
	});
	let sortedExp = users.map(toNumber('exp')).sort(sort('exp'));
	let sortedLim = users.map(toNumber('limit')).sort(sort('limit'));
	let sortedLevel = users.map(toNumber('level')).sort(sort('level'));
	let sortedMoney = users.map(toNumber('money')).sort(sort('money'));
	let usersExp = sortedExp.map(enumGetKey);
	let usersLim = sortedLim.map(enumGetKey);
	let usersLevel = sortedLevel.map(enumGetKey);
	let usersMoney = sortedMoney.map(enumGetKey);
	let len = args[0] && args[0].length > 0 ? Math.min(10, Math.max(parseInt(args[0]), 10)) : Math.min(10, sortedExp.length);
	let text = `\n• *المتصدرون في الخبرة — أفضل ${len}* •\nترتيبك: *${usersExp.indexOf(m.sender) + 1}* من *${usersExp.length}*\n\n${sortedExp.slice(0, len).map(({ jid, exp }, i) => `${i + 1}. ${participants.some((p) => jid === p.jid) ? `(${conn.getName(jid)}) wa.me/` : '@'}${jid.split`@`[0]} *${exp} خبرة*`).join`\n`}\n\n• *المتصدرون في الرصيد — أفضل ${len}* •\nترتيبك: *${usersLim.indexOf(m.sender) + 1}* من *${usersLim.length}*\n\n${sortedLim.slice(0, len).map(({ jid, limit }, i) => `${i + 1}. ${participants.some((p) => jid === p.jid) ? `(${conn.getName(jid)}) wa.me/` : '@'}${jid.split`@`[0]} *${limit} رصيد*`).join`\n`}\n\n• *المتصدرون في المستوى — أفضل ${len}* •\nترتيبك: *${usersLevel.indexOf(m.sender) + 1}* من *${usersLevel.length}*\n\n${sortedLevel.slice(0, len).map(({ jid, level }, i) => `${i + 1}. ${participants.some((p) => jid === p.jid) ? `(${conn.getName(jid)}) wa.me/` : '@'}${jid.split`@`[0]} *المستوى ${level}*`).join`\n`}\n\n• *المتصدرون في المال — أفضل ${len}* •\nترتيبك: *${usersMoney.indexOf(m.sender) + 1}* من *${usersMoney.length}*\n\n${sortedMoney.slice(0, len).map(({ jid, money }, i) => `${i + 1}. ${participants.some((p) => jid === p.jid) ? `(${conn.getName(jid)}) wa.me/` : '@'}${jid.split`@`[0]} *${money} مال*`).join`\n`}
`.trim();
	let lbnya = 'https://files.cults3d.com/uploaders/21646250/illustration-file/4fcb5125-8c8b-40b1-ae64-62feea6cb2a2/ousamaall.png';
	conn.sendFile(m.chat, lbnya, '', text, m, {
		contextInfo: {
			mentionedJid: [...usersExp.slice(0, len), ...usersLim.slice(0, len), ...usersLevel.slice(0, len), ...usersMoney.slice(0, len)].filter((v) => !participants.some((p) => v === p.jid)),
		},
	});
};
handler.help = ['المتصدرون']
handler.tags = ['مغامرات']
handler.command = /^(المتصدرون|leadersort|lb)$/i
handler.group = true;
handler.exp = 0;

export default handler;

function sort(property, ascending = true) {
	if (property) return (...args) => args[ascending & 1][property] - args[!ascending & 1][property];
	else return (...args) => args[ascending & 1] - args[!ascending & 1];
}

function toNumber(property, _default = 0) {
	if (property)
		return (a, i, b) => {
			return { ...b[i], [property]: a[property] === undefined ? _default : a[property] };
		};
	else return (a) => (a === undefined ? _default : a);
}

function enumGetKey(a) {
	return a.jid;
}
