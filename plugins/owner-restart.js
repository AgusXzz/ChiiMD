import { parentPort } from 'worker_threads';

let handler = async (m, { conn }) => {
	if (!parentPort) throw 'لا تفعل: node main.js\nافعل: node index.js';
	if (global.conn.user.jid == conn.user.jid) {
		await m.reply('```إ ع ا د ة   ا ل ت ش غ ي ل . . .```');
		parentPort.postMessage('restart');
	} else throw '_eeeeeiiittsssss..._';
};

handler.help = ['إعادة_تشغيل']
handler.tags = ['مالك']
handler.command = /^(إعادة_تشغيل|res(tart)?)$/i
handler.owner = true;

export default handler;
