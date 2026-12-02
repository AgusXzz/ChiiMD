export function before(m) {
	let user = global.db.data.users[m.sender];
	if (user?.afk > -1) {
		m.reply(
			`\n${conn.getName(m.sender)} عاد من الغياب${user.afkReason ? ' بعد ' + user.afkReason : ''}\nالمدة ${(new Date() - user.afk).toTimeString()}\n  `.trim()
		);
		user.afk = -1;
		user.afkReason = '';
	}
	let jids = [...new Set([...(m.mentionedJid || []), ...(m.quoted ? [m.quoted.sender] : [])])];
	for (let jid of jids) {
		let user = global.db.data.users[jid];
		if (!user) continue;
		let afkTime = user.afk;
		if (!afkTime || afkTime < 0) continue;
		let reason = user.afkReason;
		m.reply(
			`\n${conn.getName(m.sender)} لا تذكره!\nهو غائب ${reason ? 'بسبب ' + reason : 'بدون سبب'}\nالمدة ${(new Date() - afkTime).toTimeString()}\n  `.trim()
		);
	}
	return true;
}
