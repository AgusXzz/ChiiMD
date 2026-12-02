let handler = async (m, { conn }) => {
        conn.reply(
                m.chat,
                `
*قائمة الأوامر المخصصة*
\`\`\`
${Object.entries(global.db.data.sticker)
        .map(([key, value], index) => `${index + 1}. ${value.locked ? `(مقفل) ${key}` : key} : ${value.text}`)
        .join('\n')}
\`\`\`
`.trim(),
                null,
                {
                        mentions: Object.values(global.db.data.sticker)
                                .map((x) => x.mentionedJid)
                                .reduce((a, b) => [...a, ...b], []),
                }
        );
};

handler.help = ['قائمة_الأوامر'];
handler.tags = ['قاعدة'];
handler.command = /^(قائمة_الأوامر|listcmd)$/i;

export default handler;
