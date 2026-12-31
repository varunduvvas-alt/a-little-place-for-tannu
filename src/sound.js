let ac,master
export function startSound(){
 try{ac=new AudioContext();master=ac.createGain();master.connect(ac.destination)
 ;[220,277.2,329.6].forEach(f=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;g.gain.value=.012;o.connect(g).connect(master);o.start()})}catch{}
}
export function tone(f,d=.4,v=.08,delay=0){
 if(!ac)return
 const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+delay
 o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d)
 o.connect(g).connect(master);o.start(t);o.stop(t+d)
}
export const mute=m=>{if(master)master.gain.value=m?0:1}
