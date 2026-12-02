let handler = async (m, { conn, participants }) => {
	let users = participants.map((u) => u.id).filter((v) => v !== conn.user.jid);
	if (!m.quoted) throw `✳️ ردّ على رسالة`;
	conn.sendMessage(m.chat, { forward: m.quoted.fakeObj, mentions: users });
};

handler.help = ['إشاره_الجميع']
handler.tags = ['مجموعات']
handler.command = /^(إشاره_الجميع|totag|tag)$/i

handler.admin = true;
handler.group = true;

export default handler;
