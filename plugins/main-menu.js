import moment from 'moment-timezone';
import * as levelling from '../lib/levelling.js';
import fs from 'fs';

const handler = async (m, { conn, usedPrefix: _p, command, isOwner, args }) => {
	const allTags = {
                رئيسي: 'القائمة الرئيسية',
                ذكاء: 'قائمة الذكاء الاصطناعي',
                تحميل: 'قائمة التحميل',
                قاعدة: 'قائمة قاعدة البيانات',
                ملصقات: 'قائمة الملصقات',
                أدوات: 'قائمة الأدوات',
                مغامرات: 'قائمة المغامرات',
                ترفيه: 'قائمة الترفيه',
                مجموعات: 'قائمة المجموعات',
                مستوى: 'قائمة المستوىات',
                معلومات: 'قائمة المعلومات',
                مالك: 'قائمة المالك',
                ألعاب: 'قائمة الألعاب',
                إنترنت: 'قائمة الإنترنت',
        };

	let teks = (args[0] || '').toLowerCase();
	let tags = {};

	if (!Object.keys(allTags).includes(teks) && !Object.values(allTags).some((v) => v.toLowerCase().includes(teks))) {
		teks = 'all';
	}

	tags = teks === 'all' ? { ...allTags } : Object.fromEntries(Object.entries(allTags).filter(([k, v]) => k === teks || v.toLowerCase().includes(teks)));

	if (!isOwner) delete tags.مالك;
	if (!m.isGroup) delete tags.مجموعات;

	const defaultMenu = {
		before: `
┌ ◦ *[ %me ]*
├ *${ucapan()} %name*
│
│ ◦ الرصيد : *%limit*
│ ◦ الرتبة : *%role*
│ ◦ المستوى : *%level (%exp / %maxexp)* [%xp4levelup]
│ ◦ إجمالي الخبرة : %totalexp XP
│
│ ◦ التاريخ: *%week، %date*
│ ◦ مدة التشغيل: *%uptime*
│ ◦ قاعدة البيانات: %rtotalreg من %totalreg
│
│ ◦ ملاحظة :
│ ◦ *🄿* = مميز
│ ◦ *🄻* = رصيد
└────
%readmore`.trim(),
		header: '┌ ◦ *[ %category ]*',
		body: '│ ◦ %cmd %flags',
		footer: '└—',
		after: '',
	};

	try {
		const plugins = Object.values(global.plugins).filter((p) => !p.disabled);
		const help = plugins.map((p) => ({
			help: Array.isArray(p.help) ? p.help : [p.help],
			tags: Array.isArray(p.tags) ? p.tags : [p.tags],
			prefix: 'customPrefix' in p,
			limit: p.limit ? '🄻' : '',
			premium: p.premium ? '🄿' : '',
			owner: p.owner ? '🄾' : '',
		}));

		const rows = [];
		Object.keys(allTags).map((tag) => {
			rows.push({
				title: allTags[tag] + '😜',
				description: 'لعرض ' + tag,
				id: `${_p + command} ${tag}`,
			});
		});

		const text = [
			defaultMenu.before,
			...Object.keys(tags).map((tag) => {
				const items = help
					.filter((p) => p.tags.includes(tag))
					.flatMap((p) =>
						p.help.map((h) => {
							const cmd = p.prefix ? h : `${_p}${h}`;
							const flags = [p.limit, p.premium, p.owner, p.rowner].join(' ');
							return defaultMenu.body
								.replace(/%cmd/g, cmd)
								.replace(/%flags/g, flags)
								.trim();
						})
					)
					.join('\n');
				return `${defaultMenu.header.replace(/%category/g, tags[tag])}\n${items}\n${defaultMenu.footer}`;
			}),
			defaultMenu.after,
		].join('\n');

		let { exp, limit, money, level, role, registered } = global.db.data.users[m.sender];
		let { min, xp, max } = levelling.xpRange(level, global.multiplier);
		let name = registered ? global.db.data.users[m.sender].name : conn.getName(m.sender);
		let _uptime = process.uptime() * 1000;
		let uptime = clockString(_uptime);
		let totalreg = Object.keys(global.db.data.users).length;
		let rtotalreg = Object.values(global.db.data.users).filter((user) => user.registered == true).length;
		let d = new Date(new Date() + 3600000);
		let locale = 'ar-EG';
		let week = d.toLocaleDateString(locale, { weekday: 'long' });
		let date = d.toLocaleDateString(locale, {
			day: 'numeric',
			month: 'long',
			year: 'numeric',
		});

		const replace = {
			'%': '',
			p: _p,
			uptime,
			me: conn.user.name,
			exp: exp - min,
			maxexp: xp,
			totalexp: exp,
			xp4levelup: max - exp <= 0 ? `جاهز لـ *${_p}ترقية*` : `متبقي ${max - exp} XP للترقية`,
			level,
			limit,
			name,
			money,
			week,
			date,
			totalreg,
			rtotalreg,
			role,
			readmore: readMore,
		};

		conn.sendButton(
			m.chat,
			{
				image: fs.readFileSync('./media/menu.jpg'),
				caption: style(text.replace(new RegExp(`%(${Object.keys(replace).sort((a, b) => b.length - a.length).join`|`})`, 'g'), (_, name) => '' + replace[name])),
				footer: global.namebot,
				buttons: [
					{
						name: 'single_select',
						buttonParamsJson: JSON.stringify({
							title: 'قائمة الأوامر',
							sections: [
								{
									rows,
								},
							],
						}),
					},
					{
						name: 'quick_reply',
						buttonParamsJson: JSON.stringify({
							display_text: 'المالك',
							id: _p + 'owner',
						}),
					},
					{
						name: 'quick_reply',
						buttonParamsJson: JSON.stringify({
							display_text: 'سكربت البوت',
							id: _p + 'script',
						}),
					},
				],
				contextInfo: {
					mentionedJid: conn.parseMention(text),
					forwardingScore: 10,
					isForwarded: true,
					forwardedNewsletterMessageInfo: {
						newsletterJid: '120363405875325459@newsletter',
						serverMessageId: 142,
						newsletterName: global.namebot,
					},
				},
			},
			{ quoted: m }
		);
	} catch (e) {
		console.error(e);
		m.reply('حدث خطأ أثناء عرض القائمة.');
	}
};

handler.help = ['قائمة']
handler.command = /^(قائمة|menu|help|\?)$/i
handler.exp = 3;

export default handler;

const more = String.fromCharCode(8206);
const readMore = more.repeat(4001);

function style(text, style = 1) {
	const xStr = 'abcdefghijklmnopqrstuvwxyz1234567890'.split('');
	const yStr = {
		1: 'ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘqʀꜱᴛᴜᴠᴡxʏᴢ1234567890',
	}[style].split('');
	return text
		.toLowerCase()
		.split('')
		.map((char) => {
			const i = xStr.indexOf(char);
			return i !== -1 ? yStr[i] : char;
		})
		.join('');
}

function clockString(ms) {
	let h = isNaN(ms) ? '--' : Math.floor(ms / 3600000);
	let m = isNaN(ms) ? '--' : Math.floor(ms / 60000) % 60;
	let s = isNaN(ms) ? '--' : Math.floor(ms / 1000) % 60;
	return [h, m, s].map((v) => v.toString().padStart(2, 0)).join(':');
}

function ucapan() {
	const time = moment.tz('Asia/Jakarta').format('HH');
	let res = 'صباح الخير';
	if (time >= 4) {
		res = 'صباح الخير';
	}
	if (time > 10) {
		res = 'مساء الخير';
	}
	if (time >= 15) {
		res = 'مساء الخير';
	}
	if (time >= 18) {
		res = 'مساء الخير';
	}
	return res;
}
