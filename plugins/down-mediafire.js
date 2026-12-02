import * as cheerio from 'cheerio';

const mediaRegex = /https?:\/\/(www\.)?mediafire\.com\/(file|folder)\/(\w+)/;

let handler = async (m, { conn, text, usedPrefix, command }) => {
	if (!text) throw `مثال:\n${usedPrefix}${command} https://www.mediafire.com/file/941xczxhn27qbby/GBWA_V12.25FF-By.SamMods-.apk/file`;
	if (!mediaRegex.test(text)) throw 'الرابط غير صالح! تأكد من أن رابط Mediafire صحيح.';

	try {
		let res = await mediafire(text);
		let caption = `\n*💌 الاسم:* ${res.filename}\n*📊 الحجم:* ${res.sizeReadable}\n*🗂️ نوع الملف :* ${res.filetype}\n*📦 نوع MIME:* ${res.mimetype}\n*🔐 الخصوصية:* ${res.privacy}\n*👤 المالك:* ${res.owner_name}\n`.trim();

		await m.reply(caption);
		await conn.sendMessage(
			m.chat,
			{
				document: { url: res.download },
				fileName: res.filename,
				mimetype: res.mimetype,
			},
			{ quoted: m }
		);
	} catch (e) {
		console.error(e);
		m.reply('فشل جلب الملف من Mediafire.');
	}
};

handler.help = ['ميديافاير']
handler.tags = ['تحميل']
handler.command = /^(ميديافاير|mediafire|mf)$/i
handler.limit = true;

export default handler;

async function mediafire(url) {
	const match = mediaRegex.exec(url);
	if (!match) throw 'الرابط غير صالح!';

	const id = match[3];
	const response = await fetch(url);
	const html = await response.text();
	const $ = cheerio.load(html);

	const download = $('a#downloadButton').attr('href');
	if (!download) throw 'فشل جلب رابط التحميل من صفحة Mediafire.';

	const infoResponse = await fetch(`https://www.mediafire.com/api/1.5/file/get_info.php?response_format=json&quick_key=${id}`);
	const json = await infoResponse.json();

	if (json.response.result !== 'Success') throw 'فشل جلب معلومات الملف.';
	const info = json.response.file_info;

	const size = parseInt(info.size);
	const ext = info.filename.split('.').pop();

	return {
		filename: info.filename,
		ext: ext,
		size: size,
		sizeReadable: formatBytes(size),
		download: download,
		filetype: info.filetype,
		mimetype: info.mimetype || `application/${ext}`,
		privacy: info.privacy,
		owner_name: info.owner_name,
	};
}

function formatBytes(bytes, decimals = 2) {
	if (bytes === 0) return '0 بايت';
	const k = 1024;
	const dm = decimals < 0 ? 0 : decimals;
	const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
	const i = Math.floor(Math.log(bytes) / Math.log(k));
	return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
}
