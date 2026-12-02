let handler = async (m, { conn, text, usedPrefix, command }) => {
	if (!text) return conn.reply(m.chat, `مثال على الاستخدام: \n${usedPrefix + command} <النص>`, m);
	conn.sendFile(m.chat, `https://quickchart.io/qr?text=${encodeURIComponent(text)}`, 'qrcode.png', '¯\\_(ツ)_/¯', m);
};

handler.help = ['رمز_QR <النص>']
handler.tags = ['أدوات']
handler.command = /^(رمز_QR|qr(code)?)$/i

export default handler;
