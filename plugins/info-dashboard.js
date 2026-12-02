let handler = async (m) => {
	let stats = Object.entries(db.data.stats)
		.map(([key, val]) => {
			let name = Array.isArray(plugins[key]?.help) ? plugins[key]?.help.join(' , ') : plugins[key]?.help || key;
			if (/exec/.test(name)) return;
			return { name, ...val };
		})
		.filter(Boolean);
	stats = stats.sort((a, b) => b.total - a.total);

	let handlers = stats
		.slice(0, 50)
		.map(({ name, total, last, success, lastSuccess }, i) => {
			return `*${i + 1}.* *${name}*\n - *الاستخدامات* : ${total}\n - *النجاح* : ${success}\n - *آخر استخدام* : ${getTime(last)}\n - *آخر نجاح* : ${formatTime(lastSuccess)}`;
		})
		.join('\n\n');
	m.reply(handlers);
};

handler.help = ['لوحة']
handler.command = ['لوحة', 'dashbord', 'dash']
handler.tags = ['معلومات']
export default handler;

function formatTime(time) {
	const date = new Date(time);
	const month = getMonthName(date.getMonth());
	const day = date.getDate();
	const year = date.getFullYear();

	return `${day} ${month} ${year}`;
}

function getMonthName(month) {
	const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
	return months[month];
}

function getTime(ms) {
	var now = parseMs(+new Date() - ms);
	if (now.days) return `منذ ${now.days} يوم`;
	else if (now.hours) return `منذ ${now.hours} ساعة`;
	else if (now.minutes) return `منذ ${now.minutes} دقيقة`;
	else return `قبل بضع ثوانٍ`;
}

function parseMs(ms) {
	if (typeof ms !== 'number') throw 'يجب أن تكون المعاملات أرقامًا';
	return {
		days: Math.trunc(ms / 86400000),
		hours: Math.trunc(ms / 3600000) % 24,
		minutes: Math.trunc(ms / 60000) % 60,
		seconds: Math.trunc(ms / 1000) % 60,
		milliseconds: Math.trunc(ms) % 1000,
		microseconds: Math.trunc(ms * 1000) % 1000,
		nanoseconds: Math.trunc(ms * 1e6) % 1000,
	};
}
