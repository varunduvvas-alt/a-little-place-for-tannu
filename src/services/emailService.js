import emailjs from '@emailjs/browser'
let request
export function sendAcceptance(){
 const e=import.meta.env
 request ||= emailjs.send(e.VITE_EMAILJS_SERVICE_ID,e.VITE_EMAILJS_TEMPLATE_ID,{
  subject:'Tannu said YES! 🥹❤️',acceptance_status:'YES',accepted_at:new Date().toLocaleString(),
  message:"Hey Varun!\n\nSomeone just accepted your New Year date invitation!\n\nTannu said YES! 💗\n\nLooks like you have a date!\n\nNow it's your turn to ask her which day works during the first week of January.\n\nGood luck! 🥰"
 },{publicKey:e.VITE_EMAILJS_PUBLIC_KEY})
 return request.catch(err=>{console.error('EmailJS failed:',err.status,err.text||err.message);throw err})
}
