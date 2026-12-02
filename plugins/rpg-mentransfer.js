let handler = async (m, { conn, args, usedPrefix }) => {
	if (args.length < 3) {
		return conn.reply(
			m.chat,
			`مثال: *${usedPrefix}تحويل مال 100 @إشارة*\n\n*القائمة القابلة للتحويل :*\n•》مال\n• رصيد_البنك\n• جرعة\n• قمامة\n• ألماس\n• صندوق_عادي\n• صندوق_غير_عادي\n• صندوق_أسطوري\n• صندوق_نادر\n• خيط\n🪵 خشب\n• حجر\n• حديد`.trim(),
			m
		);
	} else
		try {
			let type = (args[0] || '').toLowerCase();
	const arMap = { 'مال': 'money', 'رصيد_البنك': 'tabungan', 'جرعة': 'potion', 'قمامة': 'sampah', 'ألماس': 'diamond', 'صندوق_عادي': 'common', 'صندوق_غير_عادي': 'uncommon', 'صندوق_أسطوري': 'mythic', 'صندوق_نادر': 'legendary', 'خيط': 'string', 'حجر': 'batu', 'خشب': 'kayu', 'حديد': 'iron', 'رصيد': 'limit' };
	type = arMap[type] || type;
			let count = args[1] && args[1].length > 0 ? Math.min(9999999, Math.max(parseInt(args[1]), 1)) : Math.min(1);
			let who = m.mentionedJid ? m.mentionedJid[0] : args[2].replace(/[@ .+-]/g, '').replace(' ', '') + '@s.whatsapp.net';
			if (!m.mentionedJid || !args[2]) throw 'أشر إلى أحدهم أو اكتب رقمه!!';
			switch (type) {
				case 'money':
				case 'uang':
					if (global.db.data.users[m.sender].money >= count * 1) {
						try {
							global.db.data.users[m.sender].money -= count * 1;
							global.db.data.users[who].money += count * 1;
							conn.reply(m.chat, `تم تحويل مبلغ ${count}`.trim(), m);
						} catch (e) {
							global.db.data.users[m.sender].money += count * 1;
							m.reply('فشل التحويل');
							console.log(e);
						}
					} else conn.reply(m.chat, `مالك لا يكفي لتحويل ${count}`.trim(), m);
					break;
				case 'tabungan':
				case 'atm':
					if (global.db.data.users[m.sender].atm >= count * 1) {
						try {
							global.db.data.users[m.sender].atm -= count * 1;
							global.db.data.users[who].atm += count * 1;
							conn.reply(m.chat, `تم تحويل ${count} من رصيد البنك`.trim(), m);
						} catch (e) {
							global.db.data.users[m.sender].atm += count * 1;
							m.reply('فشل التحويل');
							console.log(e);
						}
					} else conn.reply(m.chat, `رصيد البنك لا يكفي لتحويل ${count}`.trim(), m);
					break;
				case 'limit':
					if (global.db.data.users[m.sender].limit >= count * 1) {
						try {
							global.db.data.users[m.sender].limit -= count * 1;
							global.db.data.users[who].limit += count * 1;
							conn.reply(m.chat, `تم تحويل ${count} من الرصيد`.trim(), m);
						} catch (e) {
							[m.sender].limit += count * 1;
							m.reply('فشل التحويل');
							console.log(e);
						}
					} else conn.reply(m.chat, `رصيدك لا يكفي لتحويل ${count}`.trim(), m);
					break;
				case 'potion':
					if (global.db.data.users[m.sender].potion >= count * 1) {
						try {
							global.db.data.users[m.sender].potion -= count * 1;
							global.db.data.users[who].potion += count * 1;
							conn.reply(m.chat, `تم تحويل ${count} جرعة`.trim(), m);
						} catch (e) {
							global.db.data.users[m.sender].potion += count * 1;
							m.reply('فشل التحويل');
							console.log(e);
						}
					} else conn.reply(m.chat, `جرعاتك غير كافية`.trim(), m);
					break;
				case 'sampah':
				case 'trash':
					if (global.db.data.users[m.sender].sampah >= count * 1) {
						try {
							global.db.data.users[m.sender].sampah -= count * 1;
							global.db.data.users[who].sampah += count * 1;
							conn.reply(m.chat, `تم تحويل ${count} قمامة`.trim(), m);
						} catch (e) {
							global.db.data.users[m.sender].sampah += count * 1;
							m.reply('فشل التحويل');
							console.log(e);
						}
					} else conn.reply(m.chat, `القمامة لديك غير كافية`.trim(), m);
					break;
				case 'diamond':
					if (global.db.data.users[m.sender].diamond >= count * 1) {
						try {
							global.db.data.users[m.sender].diamond -= count * 1;
							global.db.data.users[who].diamond += count * 1;
							conn.reply(m.chat, `تم تحويل ${count} ألماس`.trim(), m);
						} catch (e) {
							global.db.data.users[m.sender].diamond += count * 1;
							m.reply('فشل التحويل');
							console.log(e);
						}
					} else conn.reply(m.chat, `الألماس لديك غير كافٍ`.trim(), m);
					break;
				case 'common':
					if (global.db.data.users[m.sender].common >= count * 1) {
						try {
							global.db.data.users[m.sender].common -= count * 1;
							global.db.data.users[who].common += count * 1;
							conn.reply(m.chat, `تم تحويل ${count} صندوق عادي`.trim(), m);
						} catch (e) {
							global.db.data.users[m.sender].common += count * 1;
							m.reply('فشل التحويل');
							console.log(e);
						}
					} else conn.reply(m.chat, `الصناديق العادية لديك غير كافية`.trim(), m);
					break;
				case 'uncommon':
					if (global.db.data.users[m.sender].uncommon >= count * 1) {
						try {
							global.db.data.users[m.sender].uncommon -= count * 1;
							global.db.data.users[who].uncommon += count * 1;
							conn.reply(m.chat, `تم تحويل ${count} صندوق غير عادي`.trim(), m);
						} catch (e) {
							global.db.data.users[m.sender].uncommon += count * 1;
							m.reply('فشل التحويل');
							console.log(e);
							if (DevMode) {
								for (let jid of global.owner.map((v) => v.replace(/[^0-9]/g, '') + '@s.whatsapp.net').filter((v) => v != conn.user.jid)) {
									conn.reply(jid, 'خطأ في التحويل\nالرقم: *' + m.sender.split`@`[0] + '*\nالأمر: *' + m.text + '*\n\n*' + e + '*', m);
								}
							}
						}
					} else conn.reply(m.chat, `الصناديق غير العادية لديك غير كافية`.trim(), m);
					break;
				case 'mythic':
					if (global.db.data.users[m.sender].mythic >= count * 1) {
						try {
							global.db.data.users[m.sender].mythic -= count * 1;
							global.db.data.users[who].mythic += count * 1;
							conn.reply(m.chat, `تم تحويل ${count} صندوق أسطوري`.trim(), m);
						} catch (e) {
							global.db.data.users[m.sender].mythic += count * 1;
							m.reply('فشل التحويل');
							console.log(e);
						}
					} else conn.reply(m.chat, `الصناديق الأسطورية لديك غير كافية`.trim(), m);
					break;
				case 'legendary':
					if (global.db.data.users[m.sender].legendary >= count * 1) {
						try {
							global.db.data.users[m.sender].legendary -= count * 1;
							global.db.data.users[who].legendary += count * 1;
							conn.reply(m.chat, `تم تحويل ${count} صندوق نادر`.trim(), m);
						} catch (e) {
							global.db.data.users[m.sender].legendary += count * 1;
							m.reply('فشل التحويل');
							console.log(e);
						}
					} else conn.reply(m.chat, `الصناديق النادرة لديك غير كافية`.trim(), m);
					break;
				case 'string':
					if (global.db.data.users[m.sender].string >= count * 1) {
						try {
							global.db.data.users[m.sender].string -= count * 1;
							global.db.data.users[who].string += count * 1;
							conn.reply(m.chat, `تم تحويل ${count} خيط`.trim(), m);
						} catch (e) {
							global.db.data.users[m.sender].string += count * 1;
							m.reply('فشل التحويل');
							console.log(e);
						}
					} else conn.reply(m.chat, `الخيط لديك لا يكفي لتحويل ${count}`.trim(), m);
					break;
				case 'batu':
				case 'rock':
					if (global.db.data.users[m.sender].rock >= count * 1) {
						try {
							global.db.data.users[m.sender].rock -= count * 1;
							global.db.data.users[who].rock += count * 1;
							conn.reply(m.chat, `تم تحويل ${count} حجر`.trim(), m);
						} catch (e) {
							global.db.data.users[m.sender].rock += count * 1;
							m.reply('فشل التحويل');
							console.log(e);
						}
					} else conn.reply(m.chat, `الحجر لديك لا يكفي لتحويل ${count}`.trim(), m);
					break;
				case 'kayu':
				case 'wood':
					if (global.db.data.users[m.sender].wood >= count * 1) {
						try {
							global.db.data.users[m.sender].wood -= count * 1;
							global.db.data.users[who].wood += count * 1;
							conn.reply(m.chat, `تم تحويل ${count} خشب`.trim(), m);
						} catch (e) {
							global.db.data.users[m.sender].wood += count * 1;
							m.reply('فشل التحويل');
							console.log(e);
						}
					} else conn.reply(m.chat, `الخشب لديك لا يكفي لتحويل ${count}`.trim(), m);
					break;
				case 'iron':
					if (global.db.data.users[m.sender].iron >= count * 1) {
						try {
							global.db.data.users[m.sender].iron -= count * 1;
							global.db.data.users[who].iron += count * 1;
							conn.reply(m.chat, `تم تحويل ${count} حديد`.trim(), m);
						} catch (e) {
							global.db.data.users[m.sender].iron += count * 1;
							m.reply('فشل التحويل');
							console.log(e);
						}
					} else conn.reply(m.chat, `الحديد لديك لا يكفي لتحويل ${count}`.trim(), m);
					break;
				default:
					return conn.reply(
						m.chat,
						`مثال: *${usedPrefix}تحويل مال 100 @إشارة*\n\n*القائمة القابلة للتحويل :*\n•》مال\n• رصيد_البنك\n• جرعة\n• قمامة\n• ألماس\n• صندوق_عادي\n• صندوق_غير_عادي\n• صندوق_أسطوري\n• صندوق_نادر\n• خيط\n🪵 خشب\n• حجر\n• حديد`.trim(),
						m
					);
			}
		} catch (e) {
			conn.reply(
				m.chat,
				`مثال: *${usedPrefix}تحويل مال 100 @إشارة*\n\n*القائمة القابلة للتحويل :*\n•》مال\n• رصيد_البنك\n• جرعة\n• قمامة\n• ألماس\n• صندوق_عادي\n• صندوق_غير_عادي\n• صندوق_أسطوري\n• صندوق_نادر\n• خيط\n🪵 خشب\n• حجر\n• حديد`.trim(),
				m
			);
			console.log(e);
		}
};

handler.help = ['تحويل']
handler.tags = ['مغامرات']
handler.command = /^(تحويل|transfer|tf)$/i
handler.group = true;

export default handler;
