import path from 'path';
import { unlinkSync } from 'fs';
let handler = async (m, { usedPrefix, __dirname, args }) => {
	let ar = Object.keys(plugins);
	let ar1 = ar.map((v) => v.replace('.js', ''));
	if (!args) throw `مم.. أين النص؟\n\nمثال:\n${usedPrefix + command} معلومات`;
	if (!ar1.includes(args[0])) throw `*🗃️ غير موجود!*\n==================================\n\n${ar1.map((v) => ' ' + v).join`\n`}`;
	const file = path.join(__dirname, '../plugins/' + args[0] + '.js');
	unlinkSync(file);
	conn.reply(m.chat, `تم حذف "plugins/${args[0]}.js" بنجاح`, m);
};
handler.help = ['حذف_إضافة']
handler.tags = ['مالك']
handler.command = /^(حذف_إضافة|dfp)$/i
handler.owner = true;

export default handler;
