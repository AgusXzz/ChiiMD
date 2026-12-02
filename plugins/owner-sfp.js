import fs from 'fs';
import syntaxError from 'syntax-error';

let handler = async (m, { text, usedPrefix, command }) => {
	if (!text) throw `مم.. أين النص؟\n\nالاستخدام:\n${usedPrefix + command} <النص>\n\nمثال:\n${usedPrefix + command} plugins/file.js`;

	if (!m.quoted?.text) throw `ردّ على الرسالة!`;

	let code = m.quoted.text;
	let path = `./plugins/${text}.js`;

	let err = syntaxError(code, path, {
		sourceType: 'module',
		allowAwaitOutsideFunction: true,
	});

	if (err)
		throw `❌ خطأ في الصياغة\n\nالرسالة : ${err.message}\nالسطر : ${err.line}\nالعمود : ${err.column}\nالتوضيح : ${err.annotated}`;
	fs.writeFileSync(path, code);
	m.reply(`✅ تم الحفظ في ${path}`);
};

handler.help = ['حفظ_ملف <النص>']
handler.tags = ['مالك']
handler.command = /^(حفظ_ملف|sfp)$/i
handler.owner = true;

export default handler;
