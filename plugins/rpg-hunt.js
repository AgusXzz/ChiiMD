let handler = async (m, { conn }) => {
	let monsters = [
		{ area: 1, name: 'Goblin' },
		{ area: 1, name: 'Slime' },
		{ area: 1, name: 'Wolf' },
		{ area: 2, name: 'Nymph' },
		{ area: 2, name: 'Skeleton' },
		{ area: 2, name: 'Wolf' },
		{ area: 3, name: 'شيطان صغير' },
		{ area: 3, name: 'Ghost' },
		{ area: 3, name: 'Zombie' },
		{ area: 4, name: 'Imp' },
		{ area: 4, name: 'Witch' },
		{ area: 4, name: 'Zombie' },
		{ area: 5, name: 'Ghoul' },
		{ area: 5, name: 'عقرب عملاق' },
		{ area: 5, name: 'Unicorn' },
		{ area: 6, name: 'روبوت صغير' },
		{ area: 6, name: 'Sorcerer' },
		{ area: 6, name: 'Unicorn' },
		{ area: 7, name: 'Cecaelia' },
		{ area: 7, name: 'بيرانا عملاقة' },
		{ area: 7, name: 'Mermaid' },
		{ area: 8, name: 'تمساح عملاق' },
		{ area: 8, name: 'Nereid' },
		{ area: 8, name: 'Mermaid' },
		{ area: 9, name: 'Demon' },
		{ area: 9, name: 'Harpy' },
		{ area: 9, name: 'روبوت قاتل' },
		{ area: 10, name: 'Dullahan' },
		{ area: 10, name: 'Manticore' },
		{ area: 10, name: 'روبوت قاتل' },
		{ area: 11, name: 'تنين صغير' },
		{ area: 11, name: 'تنين شاب' },
		{ area: 11, name: 'تنين صغير بحراشف' },
		{ area: 12, name: 'تنين يافع' },
		{ area: 12, name: 'تنين ليس صغيرًا جدًا' },
		{ area: 12, name: 'تنين يافع بحراشف' },
		{ area: 13, name: 'تنين كبير بالتأكيد' },
		{ area: 13, name: 'تنين مراهق' },
		{ area: 13, name: 'تنين مراهق بحراشف' },
	];
	let player = global.db.data.users[m.sender];
	let pengirim = m.sender.split('@')[0];
	let __timers = new Date() - global.db.data.users[m.sender].lasthunt;
	let _timers = 1200000 - __timers;
	let timers = clockString(_timers);

	let area_monsters = monsters[Math.floor(Math.random() * monsters.length)];
	let monster = area_monsters.name;
	area_monsters = area_monsters.area;
	let monsterName = monster.toUpperCase();

	if (new Date() - global.db.data.users[m.sender].lasthunt > 1200000) {
		let coins = parseInt(Math.floor(Math.random() * 100000));
		let exp = parseInt(Math.floor(Math.random() * 10000));
		let _healing = `${Math.floor(Math.random() * 100)}`.trim();
		let healing = _healing * 1;
		player.health -= healing;
		player.lasthunt = new Date() * 1; // waktu hunt 2menit

		if (player.health < 0) {
			let msg = `*@${pengirim}* لقد قُتلت على يد ${monsterName}`;
			if (player.level > 0) {
				if (player.sword > 0) {
					player.level -= 1;
					player.sword -= 5;
					player.exp -= exp * 1;
					msg += `\nانخفض مستواك بمقدار 1 لأنك مِت أثناء الصيد!\nانخفض سيفك بمقدار 5 لأنك مِت أثناء الصيد!`;
				}
			}
			player.health = 100;
			await conn.reply(m.chat, msg, m, { mentions: conn.parseMention(msg) });
			return;
		}

		player.money += coins * 1;
		player.exp += exp * 1;
		global.db.data.users[m.sender].tiketcoin += 1;

		let pesan = `عثرت على *${monsterName}*\n*@${pengirim}* لقد قتلته\nحصلت على:\n${new Intl.NumberFormat('en-US').format(coins)} مال\n${new Intl.NumberFormat('en-US').format(exp)} خبرة\nانخفضت صحتك -${healing}، المتبقي ${player.health} صحة\n\n+1 تذكرة`;
		await conn.reply(m.chat, pesan, m, { mentions: conn.parseMention(pesan) });
	} else throw `انتظر ${timers} للصيد مرة أخرى`;
};

handler.help = ['صيد_وحوش']
handler.tags = ['ألعاب']
handler.command = /^(صيد_وحوش|hunter)/i
handler.limit = true;
handler.group = true;
handler.fail = null;

export default handler;

function clockString(ms) {
	let d = isNaN(ms) ? '--' : Math.floor(ms / 86400000);
	let h = isNaN(ms) ? '--' : Math.floor(ms / 3600000) % 24;
	let m = isNaN(ms) ? '--' : Math.floor(ms / 60000) % 60;
	let s = isNaN(ms) ? '--' : Math.floor(ms / 1000) % 60;
	return ['\n' + d, ' *يوم*\n ', h, ' *ساعة*\n ', m, ' *دقيقة*\n ', s, ' *ثانية* '].map((v) => v.toString().padStart(2, 0)).join('');
}
