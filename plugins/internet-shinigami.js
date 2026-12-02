import PDFDocument from 'pdfkit';
import sizeOf from 'image-size';

const BASE = 'https://api.shngm.io/v1';

let handler = async (m, { conn, text, args, usedPrefix, command }) => {
	if (!text) throw '❌ أدخل عنوان المانهوا';

	const cmd = usedPrefix + command;
	const type = args[0];

	if (type === 'detail' || type === 'تفاصيل') {
		let [id, page = 1] = args[1].split('|');
		page = Number(page);

		const detail = await getJSON(`${BASE}/manga/detail/${id}`);
		const chapters = await getJSON(`${BASE}/chapter/${id}/list?page=${page}&page_size=10&sort_by=chapter_number&sort_order=asc`);

		const d = detail.data;
		const getNames = (key) => d.taxonomy[key].map((v) => v.name).join(', ') || '-';

		const detailText = `\n📘 *${d.title}*\n🈶 ${d.alternative_title || '-'}\n\n⭐ التقييم: *${d.user_rate}*\n👀 المشاهدات: *${d.view_count.toLocaleString()}*\n🏆 الترتيب: *${d.rank}*\n\n📅 سنة الإصدار: *${d.release_year}*\n🌍 البلد: *${d.country_id}*\n\n👤 المؤلف: *${getNames('Author')}*\n🎨 الرسام: *${getNames('Artist')}*\n🏷️ النوع: *${getNames('Genre')}*\n\n📝 *القصة*:\n${d.description}\n`.trim();

		let rows = chapters?.data?.map((v) => ({
			title: `الفصل ${v.chapter_number}`,
			description: new Date(v.release_date).toLocaleDateString('id-ID'),
			id: `${cmd} قراءة ${v.chapter_id}`,
		}));

		if (page > 1) {
			rows.push({
				title: '⬅️ الصفحة السابقة',
				description: `الصفحة ${page - 1}`,
				id: `${cmd} تفاصيل ${id}|${page - 1}`,
			});
		}

		if (page < chapters.meta.total_page) {
			rows.push({
				title: '➡️ الصفحة التالية',
				description: `الصفحة ${page + 1}`,
				id: `${cmd} تفاصيل ${id}|${page + 1}`,
			});
		}

		return conn.sendButton(
			m.chat,
			{
				image: { url: d.cover_image_url },
				text: detailText,
				title: d.title,
				footer: `الصفحة ${page}/${chapters.meta.total_page || '1'}`,
				buttons: [
					{
						name: 'single_select',
						buttonParamsJson: JSON.stringify({
							title: '📖 اختر الفصل',
							sections: [{ title: 'قائمة الفصول', rows }],
						}),
					},
				],
			},
			{ quoted: m }
		);
	}

	if (type === 'read' || type === 'قراءة') {
		try {
			const chapterId = args[1];
			await m.reply('🔁 جارٍ إنشاء PDF...');

			const res = await getJSON(`${BASE}/chapter/detail/${chapterId}`);
			const c = res.data;

			const pdf = await toPDF(c.chapter.data, c.base_url, c.chapter.path);

			return conn.sendMessage(
				m.chat,
				{
					document: pdf,
					mimetype: 'application/pdf',
					fileName: `${c.manga_id}-chapter-${c.chapter_number}.pdf`,
					caption: `📖 الفصل ${c.chapter_number}`,
				},
				{ quoted: m }
			);
		} catch (e) {
			return m.reply(e.message);
		}
	}

	let [query, page = 1] = text.split('|');
	page = Number(page);

	const res = await getJSON(`${BASE}/manga/list?page=${page}&page_size=15&q=${encodeURIComponent(query)}`);

	if (!res.data?.length) throw `لم يتم العثور على "${query}"`;

	let rows = res.data.map((v) => ({
		title: v.title,
		description: `⭐ ${v.user_rate} | 👀 ${v.view_count.toLocaleString()}`,
		id: `${cmd} تفاصيل ${v.manga_id}|1`,
	}));

	if (page > 1) {
		rows.push({
			title: '⬅️ الصفحة السابقة',
			description: `الصفحة ${page - 1}`,
			id: `${cmd} ${query}|${page - 1}`,
		});
	}

	if (page < res.meta.total_page) {
		rows.push({
			title: '➡️ الصفحة التالية',
			description: `الصفحة ${page + 1}`,
			id: `${cmd} ${query}|${page + 1}`,
		});
	}

	return conn.sendButton(
		m.chat,
		{
			text: `🔎 *نتائج البحث* "${query}"\nتم العثور على ${res.data.length}`,
			title: 'بحث المانهوا',
			footer: `الصفحة ${page}/${res.meta.total_page}`,
			buttons: [
				{
					name: 'single_select',
					buttonParamsJson: JSON.stringify({
						title: '📚 اختر المانهوا',
						sections: [{ title: 'Hasil', rows }],
					}),
				},
			],
		},
		{ quoted: m }
	);
};

handler.help = ['مانهوا']
handler.tags = ['إنترنت']
handler.command = ['مانهوا', 'shinigami']
export default handler;

async function getJSON(url) {
	const res = await fetch(url);
	if (!res.ok) throw new Error(`خطأ الجلب ${res.status} ${res.statusText}`);
	return res.json();
}

async function getBuffer(url) {
	const res = await fetch(url, {
		headers: {
			'user-agent': 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36',
		},
	});

	if (!res.ok) {
		throw new Error(`خطأ جلب الصورة ${res.status} ${res.statusText}`);
	}

	return Buffer.from(await res.arrayBuffer());
}

function drawImageAutoSize(doc, img) {
	const { width, height } = sizeOf(img);
	doc.addPage({ size: [width, height], margin: 0 });
	doc.image(img, 0, 0, { width, height });
}

async function toPDF(images, baseUrl, path) {
	const doc = new PDFDocument({ autoFirstPage: false });
	const buffers = [];

	doc.on('data', (b) => buffers.push(b));

	for (const imgName of images) {
		if (/\.(webp|gif)$/i.test(imgName)) continue;
		const img = await getBuffer(`${baseUrl}${path}${imgName}`);
		drawImageAutoSize(doc, img);
	}

	doc.end();

	await new Promise((resolve, reject) => {
		doc.on('end', resolve);
		doc.on('error', reject);
	});

	return Buffer.concat(buffers);
}
