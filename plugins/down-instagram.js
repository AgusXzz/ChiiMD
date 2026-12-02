const IG_REGEX = /(https?:\/\/(?:www\.)?instagram\.com\/(?:p|reel|reels|tv)\/[A-Za-z0-9_-]+\/?)/;

const PROVIDERS = [
        {
                name: 'vdraw',
                request: (url) =>
                        fetch('https://vdraw.ai/api/v1/instagram/ins-info', {
                                method: 'POST',
                                headers: { 'Content-Type': 'application/json' },
                                body: JSON.stringify({ url, type: 'video' }),
                        }),
        },
        { name: 'vreden', request: (url) => fetch(`https://api.vreden.my.id/api/igdownload?url=${encodeURIComponent(url)}`) },
        { name: 'agatz', request: (url) => fetch(`https://api.agatz.xyz/api/instagram?url=${encodeURIComponent(url)}`) },
        { name: 'miftah', request: (url) => fetch(`https://api.miftahganzz.my.id/downloader/instagram?url=${encodeURIComponent(url)}`) },
        { name: 'bk9', request: (url) => fetch(`https://api.bk9.biz.id/downloader/instagram?url=${encodeURIComponent(url)}`) },
        { name: 'davidcyril', request: (url) => fetch(`https://api.davidcyriltech.my.id/instagram?url=${encodeURIComponent(url)}`) },
];

const MEDIA_URL = /^https?:\/\/[^\s"'<>]+\.(mp4|m4v|jpg|jpeg|webp|png)(\?[^\s"'<>]*)?$/i;

function collectMedia(node, found = []) {
        if (!node) return found;
        if (typeof node === 'string') {
                if (MEDIA_URL.test(node)) found.push(node);
                return found;
        }
        if (Array.isArray(node)) {
                node.forEach((item) => collectMedia(item, found));
                return found;
        }
        if (typeof node === 'object') {
                Object.values(node).forEach((item) => collectMedia(item, found));
        }
        return found;
}

async function igdl(url) {
        for (const provider of PROVIDERS) {
                try {
                        const res = await provider.request(url);
                        if (!res.ok) continue;

                        const text = await res.text();
                        let json;
                        try {
                                json = JSON.parse(text);
                        } catch {
                                continue;
                        }

                        const media = [...new Set(collectMedia(json))].filter((link) => !/(profile_pic|avatar|s150x150|t51\.2885)/i.test(link));

                        if (media.length) return media.sort((a, b) => Number(/\.mp4/i.test(b)) - Number(/\.mp4/i.test(a)));
                } catch {}
        }

        throw new Error('تعذر تحميل المحتوى من إنستغرام حاليًا، كل مصادر التحميل غير متاحة. جرّب لاحقًا أو رابطًا آخر.');
}

let handler = async (m, { text, usedPrefix, command }) => {
        try {
                const input = m.quoted ? m.quoted.text : text;
                const parseUrl = String(input || '').match(IG_REGEX)?.[0];

                if (!parseUrl) throw `# طريقة الاستخدام\n\n` + `> أدخل رابط إنستغرام لتحميل المحتوى\n\n` + `# مثال على الاستخدام\n` + `> *${usedPrefix + command} https://www.instagram.com/p/xxxxx*`;

                m.react('🔁');
                const medias = await igdl(parseUrl);

                for (const media of medias.slice(0, 10)) {
                        await conn.sendFile(m.chat, media, '', '', m);
                }
        } catch (err) {
                console.error('خطأ إنستغرام:', err.message);
                m.reply(err.message?.startsWith('تعذر') || err.message?.startsWith('#') ? err.message : 'حدث خطأ أثناء جلب وسائط إنستغرام~');
        }
};

handler.help = ['إنستجرام'];
handler.tags = ['تحميل'];
handler.command = /^(إنستجرام|igdl|instagram|instagdramdl)$/i;
handler.limit = true;

export default handler;
