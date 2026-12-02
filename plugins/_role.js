import { canLevelUp } from '../lib/levelling.js';

let handler = (m) => m;

handler.before = function (m) {
	let user = global.db.data.users[m.sender];
	let before = user.level * 1;
	if (user.autolevelup) {
		while (canLevelUp(user.level, user.exp, global.multiplier)) user.level++;
	}

	let role =
		user.level <= 2
			? 'مبتدئ ㋡'
			: user.level >= 2 && user.level <= 4
				? 'متعلم 1 ⚊¹'
				: user.level >= 4 && user.level <= 6
					? 'متعلم 2 ⚊²'
					: user.level >= 6 && user.level <= 8
						? 'متعلم 3 ⚊³'
						: user.level >= 8 && user.level <= 10
							? 'متعلم 4 ⚊⁴'
							: user.level >= 10 && user.level <= 20
								? 'مغامر 1 ⚌¹'
								: user.level >= 20 && user.level <= 30
									? 'مغامر 2 ⚌²'
									: user.level >= 30 && user.level <= 40
										? 'مغامر 3 ⚌³'
										: user.level >= 40 && user.level <= 50
											? 'مغامر 4 ⚌⁴'
											: user.level >= 50 && user.level <= 60
												? 'مغامر 5 ⚌⁵'
												: user.level >= 60 && user.level <= 70
													? 'محارب 1 ☰¹'
													: user.level >= 70 && user.level <= 80
														? 'محارب 2 ☰²'
														: user.level >= 80 && user.level <= 90
															? 'محارب 3 ☰³'
															: user.level >= 90 && user.level <= 100
																? 'محارب 4 ☰⁴'
																: user.level >= 100 && user.level <= 110
																	? 'محارب 5 ☰⁵'
																	: user.level >= 110 && user.level <= 120
																		? 'قاطع طريق 1 ≣¹'
																		: user.level >= 120 && user.level <= 130
																			? 'قاطع طريق 2 ≣²'
																			: user.level >= 130 && user.level <= 140
																				? 'قاطع طريق 3 ≣³'
																				: user.level >= 140 && user.level <= 150
																					? 'قاطع طريق 4 ≣⁴'
																					: user.level >= 150 && user.level <= 160
																						? 'قاطع طريق 5 ≣⁵'
																						: user.level >= 160 && user.level <= 170
																							? 'سيّاف 1 ﹀¹'
																							: user.level >= 170 && user.level <= 180
																								? 'سيّاف 2 ﹀²'
																								: user.level >= 180 && user.level <= 190
																									? 'سيّاف 3 ﹀³'
																									: user.level >= 190 && user.level <= 200
																										? 'سيّاف 4 ﹀⁴'
																										: user.level >= 200 && user.level <= 210
																											? 'سيّاف 5 ﹀⁵'
																											: user.level >= 210 && user.level <= 220
																												? 'فارس 1 ︾¹'
																												: user.level >= 220 && user.level <= 230
																													? 'فارس 2 ︾²'
																													: user.level >= 230 && user.level <= 240
																														? 'فارس 3 ︾³'
																														: user.level >= 240 && user.level <= 250
																															? 'فارس 4 ︾⁴'
																															: user.level >= 250 && user.level <= 260
																																? 'فارس 5 ︾⁵'
																																: user.level >= 260 && user.level <= 270
																																	? 'ملازم ثانٍ 1 ♢¹'
																																	: user.level >= 270 && user.level <= 280
																																		? 'ملازم ثانٍ 2 ♢²'
																																		: user.level >= 280 && user.level <= 290
																																			? 'ملازم ثانٍ 3 ♢³'
																																			: user.level >= 290 && user.level <= 300
																																				? 'ملازم ثانٍ 4 ♢⁴'
																																				: user.level >= 300 && user.level <= 310
																																					? 'ملازم ثانٍ 5 ♢⁵'
																																					: user.level >= 310 && user.level <= 320
																																						? 'ملازم أول 1 ♢♢¹'
																																						: user.level >= 320 && user.level <= 330
																																							? 'ملازم أول 2 ♢♢²'
																																							: user.level >= 330 && user.level <= 340
																																								? 'ملازم أول 3 ♢♢³'
																																								: user.level >= 340 && user.level <= 350
																																									? 'ملازم أول 4 ♢♢⁴'
																																									: user.level >= 350 &&
																																										  user.level <= 360
																																										? 'ملازم أول 5 ♢♢⁵'
																																										: user.level >= 360 &&
																																											  user.level <= 370
																																											? 'رائد 1 ✷¹'
																																											: user.level >= 370 &&
																																												  user.level <= 380
																																												? 'رائد 2 ✷²'
																																												: user.level >= 380 &&
																																													  user.level <= 390
																																													? 'رائد 3 ✷³'
																																													: user.level >=
																																																390 &&
																																														  user.level <=
																																																400
																																														? 'رائد 4 ✷⁴'
																																														: user.level >=
																																																	400 &&
																																															  user.level <=
																																																	410
																																															? 'رائد 5 ✷⁵'
																																															: user.level >=
																																																		410 &&
																																																  user.level <=
																																																		420
																																																? 'عقيد 1 ✷✷¹'
																																																: user.level >=
																																																			420 &&
																																																	  user.level <=
																																																			430
																																																	? 'عقيد 2 ✷✷²'
																																																	: user.level >=
																																																				430 &&
																																																		  user.level <=
																																																				440
																																																		? 'عقيد 3 ✷✷³'
																																																		: user.level >=
																																																					440 &&
																																																			  user.level <=
																																																					450
																																																			? 'عقيد 4 ✷✷⁴'
																																																			: user.level >=
																																																						450 &&
																																																				  user.level <=
																																																						460
																																																				? 'عقيد 5 ✷✷⁵'
																																																				: user.level >=
																																																							460 &&
																																																					  user.level <=
																																																							470
																																																					? 'عميد مبكر ✰'
																																																					: user.level >=
																																																								470 &&
																																																						  user.level <=
																																																								480
																																																						? 'عميد فضي ✩'
																																																						: user.level >=
																																																									480 &&
																																																							  user.level <=
																																																									490
																																																							? 'عميد ذهبي ✯'
																																																							: user.level >=
																																																										490 &&
																																																								  user.level <=
																																																										500
																																																								? 'عميد بلاتيني ✬'
																																																								: user.level >=
																																																											500 &&
																																																									  user.level <=
																																																											600
																																																									? 'عميد ماسي ✪'
																																																									: user.level >=
																																																												600 &&
																																																										  user.level <=
																																																												700
																																																										? 'بطل '
																																																										: user.level >=
																																																													700 &&
																																																											  user.level <=
																																																													800
																																																											? 'فارس مقدس'
																																																											: user.level >=
																																																														800 &&
																																																												  user.level <=
																																																														900
																																																												? 'أسطورة'
																																																												: user.level >=
																																																															900 &&
																																																													  user.level <=
																																																															1000
																																																													? 'نصف إله'
																																																													: ' 𖤐 الأسطورة الكبرى 𖤐';
	user.role = role;

	if (user.autolevelup && before !== user.level) {
		m.reply(`تهانينا، لقد ارتفع مستواك!\n\n• المستوى الجديد : *${before}* -> *${user.level}*`);
	}

	return true;
};

export default handler;
