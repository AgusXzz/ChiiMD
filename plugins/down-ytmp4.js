import { ytdown } from './down-ytmp3.js';

let handler = async (m, { usedPrefix, command, text }) => {
        if (!text) throw `الاستخدام: ${usedPrefix + command} <رابط فيديو يوتيوب>`;
        m.react('🔁');
        try {
                const dl = await ytdown(text, 'video');
                const info = dl.info;
                const sthumb = await conn.adReply(
                        m.chat,
                        `– 乂 *يوتيوب - فيديو*\n> *- العنوان :* ${info.title}\n> *- القناة :* ${info.uploader}\n> *- المدة :* ${info.duration}\n> *- المشاهدات :* ${info.views}\n> *- الحجم :* ${info.size}\n> *- الجودة :* ${info.quality}`,
                        info.thumbnail,
                        m,
                        { title: info.title, source: text }
                );

                await conn.sendMessage(
                        m.chat,
                        {
                                video: { url: dl.download },
                                fileName: `${info.title}.mp4`,
                        },
                        { quoted: sthumb }
                );
        } catch (e) {
                return m.reply(e.message);
        }
};
handler.help = ['يوتيوب_فيديو'];
handler.tags = ['تحميل'];
handler.command = /^(يوتيوب_فيديو|ytv|ytmp4|ytvideo)$/i;
handler.limit = true;

export default handler;
