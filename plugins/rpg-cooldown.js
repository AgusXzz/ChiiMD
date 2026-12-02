let handler = async (m, { conn }) => {
	let user = global.db.data.users[m.sender];

	let { lastberburu, lastbansos, lastadventure, lastfishing, lastwar, lastduel, lastmining, lastdungeon, lastclaim, lastweekly, lastmonthly } = user;

	let str = `\n*—「 فترات الانتظار 」—*\n*آخر صيد :* ${lastberburu > 0 ? '❌' : '✅'}\n*آخر صيد سمك :* ${lastfishing > 0 ? '❌' : '✅'}\n*آخر مغامرة :* ${lastadventure > 0 ? '❌' : '✅'}\n*آخر مبارزة :* ${lastduel > 0 ? '❌' : '✅'}\n*آخر حرب :* ${lastwar > 0 ? '❌' : '✅'}\n*آخر زنزانة :* ${lastdungeon > 0 ? '❌' : '✅'}\n*آخر تعدين :* ${lastmining > 0 ? '❌' : '✅'}\n*آخر صدقة :* ${lastbansos > 0 ? '❌' : '✅'}\n*آخر استلام :* ${lastclaim > 0 ? '❌' : '✅'}\n*آخر أسبوعي :* ${lastweekly > 0 ? '❌' : '✅'}\n*آخر شهري :* ${lastmonthly > 0 ? '❌' : '✅'}\n`.trim();

	conn.reply(m.chat, str, m);
};

handler.help = ['فترات_الانتظار']
handler.tags = ['مغامرات']
handler.command = /^(فترات_الانتظار|cd|cooldown)$/i
handler.group = true;
export default handler;
