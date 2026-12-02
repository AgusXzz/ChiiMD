import { createHash } from 'crypto';

let handler = async function (m) {
	let sn = createHash('md5').update(m.sender).digest('hex');
	m.reply(`*الرقم التسلسلي:* ${sn}`);
};

handler.help = ['رقم_تسلسلي']
handler.tags = ['مستوى']
handler.command = /^(رقم_تسلسلي|ceksn)$/i
handler.register = true;
export default handler;
