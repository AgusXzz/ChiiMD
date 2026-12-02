let handler = async (m) => {
	let totalreg = Object.keys(global.db.data.users).length;
	let rtotalreg = Object.values(global.db.data.users).filter((user) => user.registered == true).length;
	let kon = `乂 *ا ل م س ت خ د م و ن*\n    \n╭╾• *قاعدة البيانات الحالية: ${totalreg} مستخدم*\n=\n╰╾• *المسجلون حاليًا: ${rtotalreg} مستخدم*`;
	await m.reply(kon);
};
handler.help = ['إجمالي_المستخدمين']
handler.tags = ['معلومات']
handler.command = /^(إجمالي_المستخدمين|pengguna|(jumalah)?databese|totaluser)$/i

export default handler;
