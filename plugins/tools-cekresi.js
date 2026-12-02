//follow ig @elyas_tzy ya sayangkuhhh
//f0llow ig @elyas_tzy ya sayangkuhhh
const couriers = [
  { code: "jne", name: "جي إن إي إكسبريس" },
  { code: "pos", name: "بوس إندونيسيا" },
  { code: "jnt", name: "جي آند تي إكسبريس" },
  { code: "jnt_cargo", name: "جي آند تي كارجو" },
  { code: "sicepat", name: "SiCepat" },
  { code: "tiki", name: "TIKI" },
  { code: "anteraja", name: "AnterAja" },
  { code: "wahana", name: "Wahana" },
  { code: "ninja", name: "نينجا إكسبريس" },
  { code: "lion", name: "لايون بارسل" },
  { code: "pcp", name: "بي سي بي إكسبريس" },
  { code: "jet", name: "جيت إكسبريس" },
  { code: "rex", name: "ريكس إكسبريس" },
  { code: "first", name: "فيرست لوجستيكس" },
  { code: "ide", name: "آي دي إكسبريس" },
  { code: "spx", name: "شوبي إكسبريس" },
  { code: "kgx", name: "KGXpress" },
  { code: "sap", name: "إس إيه بي إكسبريس" },
  { code: "rpx", name: "RPX" },
  { code: "lex", name: "لازادا إكسبريس" },
  { code: "indah_cargo", name: "إنداه كارجو" },
  { code: "dakota", name: "داكوتا كارجو" },
  { code: "kurir_tokopedia", name: "كورير توكوبيديا" }
]

let handler = async (m, { conn, args, usedPrefix, command }) => {
const el_api = 'f76b9f991fe424356b9c6da407792b1d1fbf33ad7a197bd0755b557a05461262' 
//500 req/minggu, bikin aja sendiri gratis di https://api.binderbyte.com
//follow ig @elyas_tzy ya sayangkuhhh
  if (!args[0]) {
    return m.reply(`أدخل رقم الشحنة\nمثال:\n${usedPrefix + command} 81902xxxx`)
  }

  if (args.length == 1) {

    let resi = args[0]

    let buttons = [
      {
        name: "single_select",
        buttonParamsJson: JSON.stringify({
          title: "اختر شركة الشحن",
          sections: [
            {
              title: "قائمة شركات الشحن",
              rows: couriers.map(v => ({
                title: v.name,
                description: `تتبع الشحنة عبر ${v.name}`,
                id: `${usedPrefix + command} ${v.code} ${resi}`
              }))
            }
          ]
        })
      }
    ]

    return conn.sendButton(
      m.chat,
      {
        text: `📦 *تتبع الشحنة*\n\nرقم الشحنة: *${resi}*\n\nيرجى اختيار شركة الشحن.`,
        footer: "تتبع الشحنة",
        buttons
      },
      { quoted: m }
    )
  }

  let courier = args[0].toLowerCase()
  let resi = args[1]

  if (!couriers.find(v => v.code == courier)) {
    return m.reply(`شركة الشحن *${courier}* غير متاحة`)
  }

  if (!resi) {
    return m.reply(`أدخل رقم الشحنة\nمثال:\n${usedPrefix + command} ${courier} 81902xxxx`)
  }

  try {

    let res = await fetch(`https://api.binderbyte.com/v1/track?api_key=${el_api}&courier=${courier}&awb=${resi}`)
    let elres = await res.json()

    let teks = `📦 *تتبع الشحنة*\n\n`
    teks += `الحالة: ${elres.status}\n`
    teks += `الرسالة: ${elres.message}\n\n`

    teks += `*الملخص*\n`
    teks += `رقم التتبع: ${elres.data.summary.awb}\n`
    teks += `شركة الشحن: ${elres.data.summary.courier}\n`
    teks += `الخدمة: ${elres.data.summary.service}\n`
    teks += `الحالة: ${elres.data.summary.status}\n`
    teks += `التاريخ: ${elres.data.summary.date}\n`
    teks += `الوصف: ${elres.data.summary.desc}\n`
    teks += `التكلفة: ${elres.data.summary.amount}\n`
    teks += `الوزن: ${elres.data.summary.weight}\n\n`

    teks += `*التفاصيل*\n`
    teks += `المصدر: ${elres.data.detail.origin}\n`
    teks += `الوجهة: ${elres.data.detail.destination}\n`
    teks += `المرسل: ${elres.data.detail.shipper}\n`
    teks += `المستلم: ${elres.data.detail.receiver}\n\n`

    teks += `*السجل*\n`
    elres.data.history.forEach((v, i) => {
      teks += `${i + 1}. ${v.date}\n`
      teks += `   ${v.desc}\n`
      teks += `   ${v.location}\n\n`
    })

    conn.sendMessage(m.chat, { text: teks }, { quoted: m })

  } catch (e) {
    m.reply('لم يتم العثور على الشحنة أو حدث خطأ في الواجهة')
  }

}

handler.help = ['تتبع_شحنة']
handler.tags = ['أدوات']
handler.command = /^(تتبع_شحنة|cekresi)$/i

export default handler
