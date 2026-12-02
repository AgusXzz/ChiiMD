let handler = async (m, { usedPrefix }) => {
	let user = global.db.data.users[m.sender];
	let ini_txt = `[ *مخزن فواكهك* ]\n\n`;
	ini_txt += `${user.pisang} موز\n`;
	ini_txt += `${user.anggur} عنب\n`;
	ini_txt += `${user.mangga} مانجو\n`;
	ini_txt += `${user.jeruk} برتقال\n`;
	ini_txt += `${user.apel} تفاح\n\n`;
	ini_txt += `اكتب *${usedPrefix}بيع* للبيع.`;
	m.reply(ini_txt);
};

handler.help = ['قائمة_الفواكه']
handler.tags = ['مغامرات']
handler.command = /^(قائمة_الفواكه|(list)?(buah|fruits?))$/i

export default handler;
