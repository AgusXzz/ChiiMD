let handler = async (m) => {
	try {
		const raw = await fetch('https://api.github.com/repos/AgusXzz/ChiiMD');
		if (!raw.ok) return m.reply('فشل الحصول على معلومات المستودع');
		const res = await raw.json();

		m.reply(`*معلومات السكربت*\n\n✨ *الاسم:* ${res.name}\n👤 *المالك:* ${res.owner.login ?? '-'}\n⭐ *النجوم:* ${res.stargazers_count ?? 0}\n🍴 *النسخ:* ${res.forks ?? 0}\n📅 *أُنشئ منذ:* ${toTime(res.created_at)}\n♻️ *آخر تحديث:* ${toTime(res.updated_at)}\n🚀 *آخر نشر:* ${toTime(res.pushed_at)}\n🔗 *الرابط:* ${res.html_url}\n`);
	} catch (err) {
		console.error(err);
		return m.reply('حاول لاحقًا.');
	}
};

handler.help = ['سكربت']
handler.tags = ['معلومات']
handler.command = ['سكربت', 'sc', 'script', 'esce']

export default handler;

function toTime(time) {
	const ts = new Date(time).getTime();
	const now = Date.now();
	const diff = Math.floor((now - ts) / 1000);

	const m = Math.floor(diff / 60);
	const h = Math.floor(diff / 3600);
	const d = Math.floor(diff / 86400);
	const mn = Math.floor(diff / 2592000);
	const y = Math.floor(diff / 31536000);

	if (diff < 60) return `منذ ${diff} ثانية`;
	if (m < 60) return `منذ ${m} دقيقة`;
	if (h < 24) return `منذ ${h} ساعة`;
	if (d < 30) return `منذ ${d} يوم`;
	if (mn < 12) return `منذ ${mn} شهر`;
	return `منذ ${y} سنة`;
}
