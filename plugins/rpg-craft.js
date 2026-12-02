let handler = async (m, { args }) => {
	let user = global.db.data.users[m.sender];
	let type = (args[0] || '').toLowerCase();

	let listCraft = `\n❏ *قائمة التصنيع*\n\n• فأس_تعدين\n  - 10 خشب\n  - 5 حجر\n  - 5 حديد\n  - 20 خيط\n\n• سيف\n  - 10 خشب\n  - 15 حديد\n  \n• فأس\n  - 5 خشب\n  - 10 حديد\n\n• صنارة_صيد\n  - 10 خشب\n  - 2 حديد\n  - 20 خيط\n\n• درع\n  - 30 حديد\n  - 1 زمرد\n  - 5 ألماس\n\n• صراف_آلي\n  - 3 زمرد\n  - 6 ألماس\n  - 10,000 مال\n\nمثال:\n.تصنيع سيف\n`;

	if (!type) return m.reply(listCraft);
	try {
		switch (type) {
			case 'pickaxe':
				if (user.pickaxe > 0) return m.reply('لديك فأس تعدين بالفعل!');
				if (user.wood < 10 || user.rock < 5 || user.iron < 5 || user.string < 20) return m.reply('المكونات غير كافية!\nتحتاج: 10 خشب، 5 حجر، 5 حديد، 20 خيط');

				user.wood -= 10;
				user.rock -= 5;
				user.iron -= 5;
				user.string -= 20;
				user.pickaxe = 1;
				user.pickaxedurability = 40;

				m.reply('نجحت في صنع 1 فأس تعدين!');
				break;

			case 'sword':
				if (user.axe > 0) return m.reply('لديك سيف بالفعل!');
				if (user.wood < 10 || user.iron < 15) return m.reply('المكونات غير كافية!\nتحتاج: 10 خشب، 15 حديد');

				user.wood -= 10;
				user.iron -= 15;
				user.sword = 1;
				user.sworddurability = 40;

				m.reply('نجحت في صنع 1 سيف!');
				break;

			case 'axe':
				if (user.sword > 0) return m.reply('لديك سيف بالفعل!');
				if (user.wood < 5 || user.iron < 10) return m.reply('المكونات غير كافية!\nتحتاج: 5 خشب، 10 حديد');

				user.wood -= 5;
				user.iron -= 10;
				user.axe = 1;
				user.axedurability = 40;

				m.reply('نجحت في صنع 1 فأس!');
				break;

			case 'fishingrod':
				if (user.fishingrod > 0) return m.reply('لديك صنارة صيد بالفعل!');
				if (user.wood < 10 || user.iron < 2 || user.string < 20) return m.reply('المكونات غير كافية!\nتحتاج: 10 خشب، 2 حديد، 20 خيط');

				user.wood -= 10;
				user.iron -= 2;
				user.string -= 20;
				user.fishingrod = 1;
				user.fishingroddurability = 40;

				m.reply('نجحت في صنع 1 صنارة صيد!');
				break;

			case 'armor':
				if (user.armor > 0) return m.reply('لديك درع بالفعل!');
				if (user.iron < 30 || user.emerald < 1 || user.diamond < 5) return m.reply('المكونات غير كافية!\nتحتاج: 30 حديد، 1 زمرد، 5 ألماس');

				user.iron -= 30;
				user.emerald -= 1;
				user.diamond -= 5;
				user.armor = 1;
				user.armordurability = 50;

				m.reply('نجحت في صنع 1 درع!');
				break;

			case 'atm':
				if (user.atm > 0) return m.reply('لديك صراف آلي بالفعل!');
				if (user.emerald < 3 || user.diamond < 6 || user.money < 10000) return m.reply('المكونات غير كافية!\nتحتاج: 3 زمرد، 6 ألماس، 10,000 مال');

				user.emerald -= 3;
				user.diamond -= 6;
				user.money -= 10000;
				user.atm = 1;
				user.fullatm = 5000000;

				m.reply('نجحت في صنع صراف آلي!');
				break;

			default:
				return m.reply(listCraft);
		}
	} catch (e) {
		console.log(e);
		m.reply('Error');
	}
};

handler.help = ['تصنيع']
handler.tags = ['مغامرات']
handler.command = /^(تصنيع|craft)$/i

export default handler;
