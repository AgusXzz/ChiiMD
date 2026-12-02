import { createHash } from 'crypto';

let Reg = /\|?(.*)([.|] *?)([0-9]*)$/i;
let handler = async function (m, { text, usedPrefix }) {
	let user = global.db.data.users[m.sender];
	const pp = await conn.profilePictureUrl(m.sender, 'image', 'buffer');
	if (user.registered === true) throw `أنت مسجل بالفعل في قاعدة البيانات، هل تريد إعادة التسجيل؟ *${usedPrefix}إلغاء_التسجيل*`;
	if (!Reg.test(text)) throw `أدخل اسمك.عمرك\nمثال: .تسجيل أحمد.20`;
	let [_, name, _splitter, age] = text.match(Reg);
	if (!name) throw 'الاسم لا يجب أن يكون فارغًا';
	if (!age) throw 'العمر لا يجب أن يكون فارغًا';
	age = parseInt(age);
	if (age > 50) throw 'كبير في السن جدًا!';
	if (age < 12) throw 'غير مسموح بالدخول لمن هم دون 12 سنة';
	user.name = name.trim();
	user.age = age;
	user.regTime = Date.now();
	user.registered = true;
	user.axe = 1;
	user.axedurability = 30;
	user.pickaxe = 1;
	user.pickaxedurability = 40;
	let sn = createHash('md5').update(m.sender).digest('hex');
	let cap = `\n─── معلومات المستخدم ───\n• الاسم: ${name}\n• العمر: ${age} سنة\n• الحالة: ناجح\n• الرقم التسلسلي: ${sn}\n\n── حزمة البداية ──\n• فأس: 1 ( متانة 30 )\n• فأس تعدين: 1 ( متانة 40 )\n`;
	conn.adReply(m.chat, cap, pp, m, {
		title: 'تم التسجيل بنجاح',
		body: 'أنت المستخدم رقم ' + Object.values(db.data.users).filter((v) => v.registered == true).length,
	});
};
handler.help = ['تسجيل <الاسم>.<العمر>']
handler.tags = ['مستوى']
handler.command = /^(تسجيل|daftar|verify|reg(ister)?)$/i

export default handler;
