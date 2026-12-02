let handler = async (m, { text }) => {
        if (!text) throw 'أدخل اسمك!';

        m.reply(
                `
╭━━━°「 *طباع ${text}* 」°━━━
┃
┃• الاسم          : ${text}
┃• الأخلاق الحسنة : ${randomPersen()}
┃• الأخلاق السيئة : ${randomPersen()}
┃• نوعه           : ${pickRandom(['طيب القلب', 'مغرور', 'بخيل', 'كريم', 'متواضع', 'ضعيف الشخصية', 'خجول', 'جبان', 'مشاغب', 'بكّاء'])}
┃• دائمًا         : ${pickRandom([
                        'مجتهد',
                        'كسول',
                        'متعاون',
                        'ثرثار',
                        'مشاغب',
                        'غير واضح',
                        'يتسوق',
                        'يتكلم مع حبيبه',
                        'يتكلم في واتساب لأنه أعزب',
                        'حزين',
                        'وحيد',
                        'سعيد',
                        'يضحك طوال اليوم',
                ])}
┃• الذكاء         : ${randomPersen()}
┃• الشقاوة        : ${randomPersen()}
┃• الشجاعة        : ${randomPersen()}
┃• الخوف          : ${randomPersen()}
╰━━━━━━━━━━━━━━━
`.trim()
        );
};

handler.help = ['طباعي <الاسم>'];
handler.tags = ['ترفيه'];
handler.command = /^(طباعي|فحص_الطباع)$/i;

export default handler;

function pickRandom(list) {
        return list[Math.floor(Math.random() * list.length)];
}

function randomPersen() {
        return (Math.random() * 100).toFixed(1) + '%';
}
