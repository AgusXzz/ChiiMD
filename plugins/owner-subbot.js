import { MAX_SUBBOTS, getSubBot, listSubBots, normalizeNumber, restoreSubBots, startSubBot, stopSubBot } from '../lib/subbot.js';

const send = async (jid, text) => {
	try {
		await global.conn?.sendMessage(jid, { text });
	} catch {}
};

const pairingText = (number, code) => `🔗 *تنصيب بوت فرعي*

📱 الرقم: ${number}

الخطوات:
1️⃣ افتح واتساب على الرقم ده
2️⃣ الإعدادات ← الأجهزة المرتبطة ← ربط جهاز
3️⃣ اختار «ربط برقم الهاتف» واكتب الكود:

*${code}*

⏳ الكود بيخلص بعد دقيقتين تقريبًا، لو انتهى ابعت الأمر تاني.`;

const start = (conn, m, number) => {
	const owner = m.sender;
	startSubBot(number, {
		owner,
		onPairing: (id, code) => send(owner, pairingText(id, code)),
		onReady: (id) => send(owner, `✅ *البوت الفرعي جاهز*\n\n📱 الرقم: ${id}\n📡 الحالة: متصل\n\nتقدر تتحكم فيه بنفس أوامر البوت العادي.`),
		onError: (id, err) => send(owner, `⚠️ *مشكلة في البوت الفرعي*\n\n📱 الرقم: ${id}\n📝 السبب: ${err}`),
	});
	return conn.reply(m.chat, `⏳ جارٍ تجهيز البوت الفرعي *${number}*...\nهبعتلك رمز الاقتران هنا حالًا.`, m);
};

let handler = async (m, { conn, text, command, usedPrefix }) => {
	if (global.isSubBot) throw 'البوت الفرعي ميقدرش ينصّب بوتات تانية.';
	const cmd = String(command || '').toLowerCase();
	const number = normalizeNumber((text || '').split(/\s+/)[0]);

	switch (cmd) {
		case 'تنصيب':
		case 'install':
		case 'jadibot':
		case 'بوت_فرعي':
			if (!number) throw `ابعت الرقم كده:\n${usedPrefix}${command} 201234567890`;
			return start(conn, m, number);

		case 'تشغيل_بوت':
		case 'startbot': {
			if (!number) throw `ابعت الرقم كده:\n${usedPrefix}${command} 201234567890`;
			if (!getSubBot(number)) throw 'الرقم ده مش متنصّب عندك، استخدم أمر التنصيب الأول.';
			return start(conn, m, number);
		}

		case 'إيقاف_بوت':
		case 'stopbot': {
			if (!number) throw `ابعت الرقم كده:\n${usedPrefix}${command} 201234567890`;
			if (!stopSubBot(number)) throw 'البوت ده مش شغّال أصلًا.';
			return conn.reply(m.chat, `⏹️ تم إيقاف البوت الفرعي *${number}*.\nالجلسة محفوظة، تقدر تشغله تاني بأمر *${usedPrefix}تشغيل_بوت ${number}*.`, m);
		}

		case 'حذف_بوت':
		case 'delbot': {
			if (!number) throw `ابعت الرقم كده:\n${usedPrefix}${command} 201234567890`;
			if (!getSubBot(number)) throw 'الرقم ده مش متنصّب أصلًا.';
			stopSubBot(number, { remove: true });
			return conn.reply(m.chat, `🗑️ تم حذف البوت الفرعي *${number}* وجلسته نهائيًا.`, m);
		}

		case 'بوتاتي':
		case 'بوتات':
		case 'mybots':
		case 'listbot': {
			const bots = listSubBots();
			if (!bots.length) throw `مفيش بوتات فرعية متنصّبة.\nابعت *${usedPrefix}تنصيب 201234567890* عشان تبدأ.`;
			const lines = bots.map((b, i) => {
				const icon = b.status === 'متصل' ? '🟢' : b.status === 'متوقف' ? '⚪' : '🟡';
				return `${i + 1}. ${icon} *${b.number}*\n   ◦ الحالة: ${b.status}\n   ◦ الجلسة: ${b.paired ? 'محفوظة ✅' : 'محتاجة اقتران ⚠️'}`;
			});
			return conn.reply(m.chat, `🤖 *البوتات الفرعية* (${bots.length}/${MAX_SUBBOTS})\n\n${lines.join('\n\n')}`, m);
		}
	}
};

handler.help = ['تنصيب <رقم>', 'بوتاتي', 'تشغيل_بوت <رقم>', 'إيقاف_بوت <رقم>', 'حذف_بوت <رقم>'];
handler.tags = ['مالك'];
handler.command = /^(تنصيب|install|jadibot|بوت_فرعي|تشغيل_بوت|startbot|إيقاف_بوت|stopbot|حذف_بوت|delbot|بوتاتي|بوتات|mybots|listbot)$/i;
handler.owner = true;

if (!global.isSubBot) {
	setTimeout(() => {
		const started = restoreSubBots({
			onPairing: (id, code) => {
				const owner = getSubBot(id)?.owner;
				if (owner) send(owner, pairingText(id, code));
			},
			onReady: (id) => {
				const owner = getSubBot(id)?.owner;
				if (owner) send(owner, `✅ البوت الفرعي *${id}* رجع اشتغل بعد إعادة التشغيل.`);
			},
			onError: (id, err) => {
				const owner = getSubBot(id)?.owner;
				if (owner) send(owner, `⚠️ البوت الفرعي *${id}* وقع: ${err}`);
			},
		});
		if (started.length) console.log('[البوتات الفرعية] تم استرجاع:', started.join(', '));
	}, 20000).unref?.();
}

export default handler;
