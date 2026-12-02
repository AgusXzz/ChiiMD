import { Worker } from 'worker_threads';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SUBBOTS_DIR = join(ROOT, 'subbots');
const REGISTRY_FILE = join(SUBBOTS_DIR, 'registry.json');
const DATA_DIR = join(ROOT, 'data');

export const MAX_SUBBOTS = 10;

const running = new Map();
const log = (...args) => console.log('[البوتات الفرعية]', ...args);

function readRegistry() {
	try {
		const raw = JSON.parse(fs.readFileSync(REGISTRY_FILE, 'utf8'));
		return raw && typeof raw === 'object' ? raw : {};
	} catch {
		return {};
	}
}

function writeRegistry(data) {
	fs.mkdirSync(SUBBOTS_DIR, { recursive: true });
	fs.writeFileSync(REGISTRY_FILE, JSON.stringify(data, null, 2));
}

export function normalizeNumber(input) {
	return String(input ?? '').replace(/[^0-9]/g, '');
}

export function getSubBot(number) {
	return readRegistry()[normalizeNumber(number)] || null;
}

export function listSubBots() {
	return Object.values(readRegistry()).map((entry) => {
		const live = running.get(entry.number);
		return {
			number: entry.number,
			owner: entry.owner || null,
			paired: !!entry.paired,
			status: live ? live.status : 'متوقف',
			startedAt: live ? live.startedAt : null,
		};
	});
}

export function isRunning(number) {
	return running.has(normalizeNumber(number));
}

export function startSubBot(number, { owner = null, onPairing, onReady, onError } = {}) {
	const id = normalizeNumber(number);
	if (id.length < 8) throw new Error('الرقم غير صالح، ابعت الرقم مع كود الدولة وبدون +');
	if (running.has(id)) throw new Error('البوت الفرعي ده شغّال بالفعل');
	if (running.size >= MAX_SUBBOTS) throw new Error(`وصلت للحد الأقصى (${MAX_SUBBOTS}) من البوتات الفرعية`);

	const sessionDir = join(SUBBOTS_DIR, id);
	fs.mkdirSync(sessionDir, { recursive: true });
	fs.mkdirSync(DATA_DIR, { recursive: true });

	const worker = new Worker(join(ROOT, 'main.js'), {
		workerData: {
			isSubBot: true,
			session: sessionDir,
			db: join(DATA_DIR, `subbot-${id}.db`),
			pairing: id,
		},
	});

	const entry = { number: id, owner, worker, status: 'بانتظار رمز الاقتران', startedAt: Date.now() };
	running.set(id, entry);

	const registry = readRegistry();
	registry[id] = {
		number: id,
		owner: owner || registry[id]?.owner || null,
		paired: !!registry[id]?.paired,
		createdAt: registry[id]?.createdAt || Date.now(),
	};
	writeRegistry(registry);

	const markPaired = (paired) => {
		const reg = readRegistry();
		if (!reg[id]) return;
		reg[id].paired = paired;
		writeRegistry(reg);
	};

	const pairingTimeout = setTimeout(() => {
		if (entry.status === 'متصل') return;
		onError?.(id, 'انتهت مدة الاقتران، ابعت أمر التنصيب تاني');
		stopSubBot(id);
	}, 3 * 60 * 1000);
	pairingTimeout.unref?.();

	worker.on('message', (msg) => {
		if (!msg || typeof msg !== 'object') return;
		switch (msg.type) {
			case 'subbot:pairing':
				entry.status = 'بانتظار رمز الاقتران';
				onPairing?.(id, msg.code);
				break;
			case 'subbot:ready':
				entry.status = 'متصل';
				clearTimeout(pairingTimeout);
				markPaired(true);
				onReady?.(id, msg.jid);
				break;
			case 'subbot:logout':
				clearTimeout(pairingTimeout);
				markPaired(false);
				onError?.(id, 'اتسجل خروج الجلسة، لازم تنصّبه من جديد');
				stopSubBot(id);
				break;
			case 'subbot:error':
				clearTimeout(pairingTimeout);
				onError?.(id, msg.message || 'خطأ غير معروف');
				stopSubBot(id);
				break;
		}
	});

	worker.on('error', (err) => {
		log('خطأ في', id, err?.message);
		running.delete(id);
		onError?.(id, err?.message || 'خطأ غير معروف');
	});

	worker.on('exit', (code) => {
		const wasOnline = entry.status === 'متصل';
		running.delete(id);
		if (!entry.stopping && wasOnline && code !== 0) onError?.(id, `توقف الاتصال (${code})`);
	});

	return entry;
}

export function stopSubBot(number, { remove = false } = {}) {
	const id = normalizeNumber(number);
	const entry = running.get(id);
	if (entry) {
		entry.stopping = true;
		try {
			entry.worker.terminate();
		} catch {}
		running.delete(id);
	}
	if (remove) {
		fs.rmSync(join(SUBBOTS_DIR, id), { recursive: true, force: true });
		for (const suffix of ['', '-wal', '-shm']) fs.rmSync(join(DATA_DIR, `subbot-${id}.db${suffix}`), { force: true });
		const registry = readRegistry();
		delete registry[id];
		writeRegistry(registry);
	}
	return !!entry;
}

export function restoreSubBots({ onPairing, onReady, onError } = {}) {
	if (global.isSubBot) return [];
	const started = [];
	for (const entry of Object.values(readRegistry())) {
		if (!entry?.paired) continue;
		try {
			startSubBot(entry.number, { owner: entry.owner, onPairing, onReady, onError });
			started.push(entry.number);
		} catch (err) {
			log('تعذر تشغيل', entry.number, err?.message);
		}
	}
	return started;
}
