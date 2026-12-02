async function handler(m) {
	if (!m.quoted) throw 'ردّ على رسالة!';
	let q = await m.getQuotedObj();
	if (!q.quoted) throw 'الرسالة التي رددت عليها لا تحتوي على رد!';
	await q.quoted.copyNForward(m.chat, true);
}
handler.help = ['مقتبس <رد>']
handler.tags = ['أدوات']
handler.command = /^(مقتبس|quoted|q)$/i
export default handler;
