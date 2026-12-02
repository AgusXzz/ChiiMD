import { delay } from 'baileys';

let handler = async (m, { text }) => {
	const nominal = parseInt(text);
	if (!nominal) throw 'كم المبلغ؟';
	if (nominal < 1000) throw 'الحد الأدنى 1,000.';
	if (nominal > 1000000) throw 'هل أنت متأكد؟';

	if (!global.pakasir || !pakasir.slug || !pakasir.apikey) throw '`pakasir.slug` و `pakasir.apikey` غير معبأين.';

	const cqris = await createQris(pakasir.slug, pakasir.apikey, nominal);
	const expiredAt = new Date(cqris.expired_at);
	expiredAt.setHours(expiredAt.getHours() - 1);
	expiredAt.setMinutes(expiredAt.getMinutes() + (global.pakasir.expired || 1));
	const expiredTime = expiredAt.toLocaleTimeString('id-ID', {
		hour: '2-digit',
		minute: '2-digit',
		hour12: false,
		timeZone: 'Asia/Jakarta',
	});

	const sQris = await conn.sendMessage(
		m.chat,
		{
			image: { url: `https://quickchart.io/qr?text=${encodeURIComponent(cqris.payment_number)}` },
			caption:
				`💳 *تبرع QRIS ${global.namebot || 'البوت'}*\n\n` +
				`🕓 *ينتهي:* ${expiredTime} بتوقيت غرب إندونيسيا\n` +
				`💸 *رسوم إدارية:* Rp${cqris.fee.toLocaleString('id-ID')}\n` +
				`💰 *الإجمالي:* Rp${cqris.total_payment.toLocaleString('id-ID')}\n` +
				`📦 *رقم الطلب:* #${cqris.order_id}`,
		},
		{ quoted: m }
	);

	let status = '';
	while (status !== 'completed') {
		if (new Date() >= expiredAt) {
			await conn.sendMessage(m.chat, { delete: sQris.key });
			return m.reply('⚠️ انتهت صلاحية QRIS، يرجى إنشاء واحد جديد.');
		}

		const res = await checkStatus(pakasir.slug, pakasir.apikey, cqris.order_id, nominal);
		if (res && res.status === 'completed') {
			status = 'completed';
			await conn.sendMessage(m.chat, { delete: sQris.key });
			m.reply('✅ تم الدفع بنجاح!\nشكرًا لتبرعك 🙏');
			break;
		}

		await delay(10000);
	}
};

handler.help = ['تبرع']
handler.tags = ['رئيسي']
handler.command = /^(تبرع|donate|donasi|traktir)$/i
export default handler;

async function createQris(project, apikey, amount) {
	try {
		const orderId = (global.namebot || 'BOT').replace(/\s/g, '_') + '-' + Math.random().toString(36).substring(2, 10).toUpperCase();

		const res = await fetch('https://app.pakasir.com/api/transactioncreate/qris', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({
				project,
				order_id: orderId,
				amount,
				api_key: apikey,
			}),
		});
		if (!res.ok) throw new Error(`HTTP ${res.status}`);
		const data = await res.json();

		if (!data?.payment) throw new Error('فشل إنشاء QRIS.');

		return data.payment;
	} catch (e) {
		throw new Error('فشل إنشاء QRIS: ' + e.message);
	}
}

async function checkStatus(project, apikey, orderId, amount) {
	try {
		const res = await fetch(`https://app.pakasir.com/api/transactiondetail?project=${project}&amount=${amount}&order_id=${orderId}&api_key=${apikey}`);
		if (!res.ok) throw new Error(`HTTP ${res.status}`);

		const data = await res.json();

		return data?.transaction;
	} catch (e) {
		throw new Error('فشل التحقق من حالة QRIS: ' + e.message);
	}
}
