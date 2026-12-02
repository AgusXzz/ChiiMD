function handler(m) {
	const data = global.owner.filter(([id, isCreator]) => id && isCreator);
	this.sendContact(
		m.chat,
		data.map(([id, name]) => [id, name]),
		m
	);
}
handler.help = ['مالك']
handler.tags = ['رئيسي']
handler.command = ['مالك', 'owner', 'creator']

export default handler;
