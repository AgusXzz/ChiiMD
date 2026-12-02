let handler = async (m, { conn }) => {
	let banteng = global.db.data.users[m.sender].banteng;
	let harimau = global.db.data.users[m.sender].harimau;
	let gajah = global.db.data.users[m.sender].gajah;
	let kambing = global.db.data.users[m.sender].kambing;
	let panda = global.db.data.users[m.sender].panda;
	let buaya = global.db.data.users[m.sender].buaya;
	let kerbau = global.db.data.users[m.sender].kerbau;
	let sapi = global.db.data.users[m.sender].sapi;
	let monyet = global.db.data.users[m.sender].monyet;
	let babihutan = global.db.data.users[m.sender].babihutan;
	let babi = global.db.data.users[m.sender].babi;
	let ayam = global.db.data.users[m.sender].ayam;

	let ndy = `قائمة الحيوانات في الحظيرة\n    \n• ثور: ${banteng} رأس\n• نمر: ${harimau} رأس\n• فيل: ${gajah} رأس\n• ماعز: ${kambing} رأس\n• باندا: ${panda} رأس\n• تمساح: ${buaya} رأس\n• جاموس: ${kerbau} رأس\n• بقرة: ${sapi} رأس\n• قرد: ${monyet} رأس\n• خنزير بري: ${babihutan} رأس\n• خنزير: ${babi} رأس\n• دجاجة: ${ayam} رأس\n \n `.trim();
	conn.reply(m.chat, ndy, m);
};
handler.help = ['حظيرة']
handler.tags = ['مغامرات']
handler.command = /^(حظيرة|kandang)$/i

export default handler;
