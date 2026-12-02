import os from 'os';
import fs from 'fs';

let handler = async (m) => {
	const start = Date.now();
	await m.react('🍌');

	const totalMem = os.totalmem();
	const freeMem = os.freemem();
	const usedMem = totalMem - freeMem;
	const memPercent = ((usedMem / totalMem) * 100).toFixed(1);

	let cap = `\`معلومات الخادم\`\n* يعمل على : ${process.env.USER === 'root' ? 'VPS' : 'استضافة (لوحة)'}\n* مجلد المنزل : ${os.homedir()}\n* المجلد المؤقت : ${os.tmpdir()} *( ${fs.readdirSync(os.tmpdir()).length} ملف )*\n* اسم المضيف : ${os.hostname()}\n* إصدار Node : ${process.version}\n* مجلد العمل : ${process.cwd()}\n\n\`إدارة الخادم\`\n* سرعة البوت : ${Date.now() - start} مللي ثانية\n* مدة تشغيل البوت : ${toTime(process.uptime() * 1000)}\n* مدة تشغيل الخادم : ${toTime(os.uptime() * 1000)}\n* الذاكرة : ${formatSize(usedMem)} / ${formatSize(totalMem)} (${memPercent}%)\n* المعالج : ${os.cpus()[0].model}\n* الإصدار : ${os.release()}\n* النوع : ${os.type()}`;

	m.reply(cap);
};

handler.help = ['سرعة']
handler.tags = ['معلومات']
handler.command = ['سرعة', 'ping', 'speed', 'os']

export default handler;

function toTime(ms) {
	let d = Math.floor(ms / 86400000);
	let h = Math.floor((ms % 86400000) / 3600000);
	let m = Math.floor((ms % 3600000) / 60000);
	let s = Math.floor((ms % 60000) / 1000);

	return (d ? `${d}ي ` : '') + (h ? `${h}س ` : '') + (m ? `${m}د ` : '') + (s ? `${s}s` : '');
}

function formatSize(size) {
	const multiplier = Math.pow(10, 1);
	return Math.round((size / (1024 * 1024)) * multiplier) / multiplier + 'MiB';
}
