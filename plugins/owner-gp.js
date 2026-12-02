import cp, { exec as _exec } from 'child_process';
import { promisify } from 'util';
let exec = promisify(_exec).bind(cp);

let handler = async (m, { usedPrefix, command, text }) => {
	let ar = Object.keys(plugins);
	let ar1 = ar.map((v) => v.replace('.js', ''));
	if (!text) throw `مم.. أين النص؟\n\nمثال:\n${usedPrefix + command} معلومات`;
	if (!ar1.includes(text)) throw `*🗃️ غير موجود!*\n==================================\n\n${ar1.map((v) => ' ' + v).join`\n`}`;
	let o;
	try {
		o = await exec('cat plugins/' + text + '.js');
	} catch (e) {
		o = e;
	} finally {
		let { stdout, stderr } = o;
		if (stdout.trim()) m.reply(stdout);
		if (stderr.trim()) m.reply(stderr);
	}
};
handler.help = ['جلب_إضافة <النص>']
handler.tags = ['مالك']
handler.command = /^(جلب_إضافة|getplugin|gp)$/i
handler.owner = true;

export default handler;
