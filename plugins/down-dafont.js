//elyas_tzy x furqan
//izin wm min
import axios from 'axios';
import * as cheerio from 'cheerio';

let handler = async (m, { conn, args }) => {
	let cmd = args[0]?.toLowerCase();

	if (!cmd)
		throw `*استخدم أحد هذه الأوامر*\n\n1 *.دافونت بحث [اسم_الخط]*\n   للبحث عن خط بالاسم.\n\n2 *.دافونت تحميل [رابط_التحميل]*\n   لتحميل الخط من رابط نتيجة البحث.\n\n*مثال :*\n.دافونت بحث fancy\n.دافونت تحميل https://dl.dafont.com/dl/?f=fancy_nancy_2`;

	switch (cmd) {
		case 'بحث':
		case 'search':
			if (!args[1]) throw 'ماذا تريد أن تبحث عنه في Dafont؟';
			const query = args[1];
			try {
				m.reply('🔍 جارٍ البحث عن الخطوط...');

				let result = await dafont(query);
				if (!result.length) throw `لم يتم العثور على الخط "${query}"`;

				let teks = `*『 بحث DAFONT 』*`;

				result.slice(0, 10).forEach((font, i) => {
					teks += `\n\n*${i + 1}. ${font.name}*\n✍️ المصمم : ${font.creator}\n⬇️ التحميلات : ${font.total_down}\n🔗 ${font.link}`;
				});

				teks += `\n\nالاستخدام:\n*.دافونت تحميل [رابط_التحميل]*`;
				m.reply(teks);
			} catch (e) {
				console.error(e);
				m.reply('❌ خطأ أثناء البحث عن الخط');
			}
			break;

		case 'تحميل':
		case 'dl':
			if (!args[1]) throw 'أين الرابط؟';
			const url = args[1];
			if (!url.startsWith('https://dl.dafont.com/')) throw '❌ الرابط غير صالح';

			try {
				m.reply('⬇️ جارٍ تحميل الخط...');

				const res = await fetch(url);

				if (!res.ok) throw `حدث خطأ ${res.statusText}`;

				const buffer = Buffer.from(await res.arrayBuffer());

				const name = url.split('=').pop();
				await conn.sendMessage(
					m.chat,
					{
						document: buffer,
						mimetype: 'application/zip',
						fileName: `${name}.zip`,
					},
					{ quoted: m }
				);
			} catch (e) {
				console.error(e);
				m.reply('❌ فشل تحميل الخط');
			}
			break;

		default:
			m.reply('*الأوامر الفرعية المتاحة :*\n.دافونت بحث\n.دافونت تحميل');
	}
};

async function dafont(query) {
	const res = await fetch('https://www.dafont.com/search.php?q=' + encodeURIComponent(query));

	if (!res.ok) throw new Error(`الحالة ${res.status}`);

	const data = await res.text();
	const $ = cheerio.load(data);
	const result = [];

	$('.lv1left.dfbg').each((_, el) => {
		const node = $(el);
		const text = node.text().replace(/\s+/g, ' ').trim();

		const name = text.split(' by ')[0].trim();
		const creator = text.split(' by ')[1]?.trim() || '-';

		const total_down = node.nextAll('div.lv2right').first().find('span.light').text().trim();

		const href = node.nextAll('div.dlbox').first().find('a.dl').attr('href');
		if (!href) return;

		result.push({
			name,
			creator,
			total_down,
			link: href.startsWith('http') ? href : 'https:' + href,
		});
	});

	return result;
}

handler.help = ['دافونت']
handler.tags = ['تحميل']
handler.command = /^(دافونت|dafont)$/i

export default handler;
