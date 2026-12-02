//ig@elyas_tzy
//furqan x elyas
//kira kira seperti itu wm nya jangan di hapus jangan di timpa jir
import { createRequire } from 'module'
const require = createRequire(import.meta.url)
const { Akinator } = require('@aqul/akinator-api')
let handler = async (m, { conn }) => {
let id = m.chat
if (!conn.akinator) conn.akinator = new Map()
if (conn.akinator.has(id)) {
return m.reply('🎯 لعبة أكيناتور تعمل بالفعل في هذه المحادثة.\nاضغط زر *استسلام* للتوقف.')
}
try {
const api = new Akinator({
region: 'id',
childMode: true
})
await api.start()
conn.akinator.set(id, api)
const progress = Math.round(api.progress)
await conn.sendButton(m.chat, {
image: { url: 'https://raw.githubusercontent.com/Furqan-si/file-random/main/CD1D1464333.jpeg' },
body: `🎩 *أكيناتور*\nفكّر في شخص أو شخصية أنمي أو أي شيء وسأحاول تخمينه\n\n${api.question}\n\n📊 التقدم : ${progress}%`,
footer: "اختر الإجابة:",
buttons: [
{ name: "quick_reply", buttonParamsJson: JSON.stringify({ display_text: "Ya", id: "1" }) },
{ name: "quick_reply", buttonParamsJson: JSON.stringify({ display_text: "Tidak", id: "2" }) },
{ name: "quick_reply", buttonParamsJson: JSON.stringify({ display_text: "لا أعرف", id: "3" }) },
{ name: "quick_reply", buttonParamsJson: JSON.stringify({ display_text: "Mungkin", id: "4" }) },
{ name: "quick_reply", buttonParamsJson: JSON.stringify({ display_text: "ربما لا", id: "5" }) },
{ name: "quick_reply", buttonParamsJson: JSON.stringify({ display_text: "🚪 استسلام", id: "nyerah" }) }
]
}, { quoted: m }) 
} catch (e) { 
  console.error(e)
m.reply('❌ فشل بدء أكيناتور.')
}

}

handler.before = async function (m) {

let id = m.chat

if (!this.akinator || !this.akinator.has(id)) return
if (!m.text) return

const session = this.akinator.get(id)
if (!session || session.processing) return

session.processing = true
const api = session

if (/nyerah/i.test(m.text)) {
this.akinator.delete(id)
session.processing = false
return m.reply('🚪 تم إيقاف لعبة أكيناتور.')
}

const answerMap = {
'1': 0,
'2': 1,
'3': 2,
'4': 3,
'5': 4,
'نعم': 0,
'ya': 0,
'لا': 1,
'tidak': 1,
'لا أعرف': 2,
'ربما': 3,
'mungkin': 3,
'ربما لا': 4
}

let answer = answerMap[m.text.toLowerCase().trim()]

if (answer === undefined) {
session.processing = false
return
}

try {

await api.answer(answer)

if (api.isWin) {

let caption = `🎉 *نجح أكيناتور في التخمين!*\n\n`
caption += `👤 *${api.sugestion_name}*\n`

if (api.sugestion_desc) caption += `${api.sugestion_desc}\n`

await this.sendButton(m.chat, {
image: { url: api.sugestion_photo },
body: caption,
footer: "انتهت اللعبة",
buttons: [
{
name: "quick_reply",
buttonParamsJson: JSON.stringify({
display_text: "العب مرة أخرى",
id: ".akinator"
})
}
]
}, { quoted: m })

this.akinator.delete(id)

} else {

const progress = Math.round(api.progress)

await this.sendButton(m.chat, {
body: `🎩 *أكيناتور*\n\n${api.question}\n\n📊 التقدم : ${progress}%`,
footer: "اختر الإجابة:",
buttons: [
{ name: "quick_reply", buttonParamsJson: JSON.stringify({ display_text: "Ya", id: "1" }) },
{ name: "quick_reply", buttonParamsJson: JSON.stringify({ display_text: "Tidak", id: "2" }) },
{ name: "quick_reply", buttonParamsJson: JSON.stringify({ display_text: "لا أعرف", id: "3" }) },
{ name: "quick_reply", buttonParamsJson: JSON.stringify({ display_text: "Mungkin", id: "4" }) },
{ name: "quick_reply", buttonParamsJson: JSON.stringify({ display_text: "ربما لا", id: "5" }) },
{ name: "quick_reply", buttonParamsJson: JSON.stringify({ display_text: "🚪 استسلام", id: "nyerah" }) }
]
}, { quoted: m })

}

} catch (e) {

console.error(e)
m.reply('❌ حدث خطأ. تم إيقاف اللعبة.')
this.akinator.delete(id)

}

session.processing = false

}

handler.help = ['أكيناتور']
handler.tags = ['ألعاب']
handler.command = /^(أكيناتور|akinator|aki)$/i
handler.limit = true

export default handler
