import emailjs from '@emailjs/browser'
let request
export function sendAcceptance(){
 request ||= emailjs.send('service_2k3s5w3','template_zgex3da',{
  subject:'Tannu said YES! 🥹❤️',
  acceptance_status:'YES',
  accepted_at:new Date().toLocaleString(),
  message:"Hey Varun!\n\nSomeone just accepted your New Year date invitation!\n\nTannu said YES! 💗\n\nLooks like you have a date!\n\nNow it's your turn to ask her which day works during the first week of January.\n\nGood luck! 🥰"
 },{publicKey:'LDjjuNRfvi4rvxgs6'})
 return request.catch(err=>{console.error('EmailJS failed:',err);throw err})
}
