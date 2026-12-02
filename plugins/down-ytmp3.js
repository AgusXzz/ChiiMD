import axios from 'axios';
import { toAudio } from '../lib/converter.js';

const INSTANCES = ['https://api.piped.private.coffee', 'https://pipedapi.ducks.party', 'https://pipedapi.adminforge.de', 'https://pipedapi.kavin.rocks'];

const HEADERS = { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36' };

const qualityNumber = (stream) => parseInt(String(stream?.quality || '').replace(/\D/g, ''), 10) || 0;

export function formatDuration(total) {
        const seconds = parseInt(total, 10);
        if (!seconds) return '-';
        const h = Math.floor(seconds / 3600);
        const m = Math.floor((seconds % 3600) / 60);
        const s = seconds % 60;
        return [h, m, s].filter((v, i) => i || v).map((v) => String(v).padStart(2, '0')).join(':');
}

export function formatViews(total) {
        const views = parseInt(total, 10);
        return views ? views.toLocaleString('ar-EG-u-nu-latn') : '-';
}

export function videoId(url) {
        const match = String(url).match(/(?:v=|\/shorts\/|youtu\.be\/|\/embed\/|\/live\/)([A-Za-z0-9_-]{11})/);
        return match?.[1] || (/^[A-Za-z0-9_-]{11}$/.test(url) ? url : null);
}

export async function piped(path) {
        let lastError;
        for (const base of INSTANCES) {
                try {
                        const { data } = await axios.get(`${base}${path}`, { timeout: 20000, headers: HEADERS });
                        if (data && typeof data === 'object') return data;
                } catch (e) {
                        lastError = e;
                }
        }
        throw new Error(`تعذر الاتصال بخادم يوتيوب${lastError ? ` (${lastError.message})` : ''}`);
}

export async function ytdown(url, type = 'video') {
        const id = videoId(url);
        if (!id) throw new Error('رابط يوتيوب غير صالح');

        const data = await piped(`/streams/${id}`);
        if (!data?.title) throw new Error('لم يتم العثور على بيانات هذا الفيديو');

        const muxed = (data.videoStreams || []).filter((s) => !s.videoOnly && String(s.mimeType).includes('mp4')).sort((a, b) => qualityNumber(b) - qualityNumber(a));
        const audioOnly = (data.audioStreams || []).slice().sort((a, b) => (b.bitrate || 0) - (a.bitrate || 0));

        const stream = type === 'audio' ? audioOnly[0] || muxed.find((s) => qualityNumber(s) <= 480) || muxed[0] : muxed.find((s) => qualityNumber(s) <= 1080) || muxed[0];

        if (!stream?.url) throw new Error('لا يوجد رابط تحميل متاح لهذا الفيديو');

        return {
                info: {
                        title: data.title,
                        uploader: data.uploader,
                        duration: formatDuration(data.duration),
                        views: formatViews(data.views),
                        size: stream.contentLength > 0 ? `${(stream.contentLength / 1024 / 1024).toFixed(2)} م.ب` : '-',
                        quality: stream.quality,
                        thumbnail: data.thumbnailUrl,
                },
                download: stream.url,
        };
}

let handler = async (m, { usedPrefix, command, text }) => {
        if (!text) throw `الاستخدام: ${usedPrefix + command} <رابط صوت يوتيوب>`;
        m.react('🔁');
        try {
                const dl = await ytdown(text, 'audio');
                const info = dl.info;
                const sthumb = await conn.adReply(
                        m.chat,
                        `– 乂 *يوتيوب - صوت*\n> *- العنوان :* ${info.title}\n> *- القناة :* ${info.uploader}\n> *- المدة :* ${info.duration}\n> *- المشاهدات :* ${info.views}\n> *- الحجم :* ${info.size}`,
                        info.thumbnail,
                        m,
                        { title: info.title, source: text }
                );
                const { data, ext } = await conn.getFile(dl.download);
                const audios = await toAudio(data, ext);
                await conn.sendMessage(
                        m.chat,
                        {
                                audio: audios.data,
                                mimetype: 'audio/mpeg',
                                fileName: `${info.title}.mp3`,
                        },
                        { quoted: sthumb }
                );
        } catch (e) {
                return m.reply(e.message);
        }
};
handler.help = ['يوتيوب_صوت'];
handler.tags = ['تحميل'];
handler.command = /^(يوتيوب_صوت|yta|ytmp3|ytaudio)$/i;
handler.limit = true;

export default handler;
