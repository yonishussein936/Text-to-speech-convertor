const textArea=document.querySelector('textarea'),
speechBtn=document.querySelector('button'),
voiceList=document.querySelector('select');
let process=speechSynthesis,
isSpeaking=true;
function voice(){
    for (const voice of process.getVoices()) {
        let selected=voice.name="Google Us English"?"selected":"";
        let option = `<option value="${voice.name}">${voice.name}(${voice.length})</option>`;
        console.log(voice);

        
       voiceList.insertAdjacentHTML('beforeend',option) 
    }
}
process.addEventListener('voiceschanged',voice)
function textToSpeech(text){
    let pronouncement = new SpeechSynthesisUtterance(text)
    for (const voice of process.getVoices()) {
        if(voice.name===voiceList){
            pronouncement.voice=voice
        }
        
    }
    speechSynthesis.speak(pronouncement)
}
speechBtn.addEventListener('click',()=>{
    event.preventDefault()
    if(textArea.value.length>0){

        if(!process.speaking){
            textToSpeech(textArea.value)
        }
        if(textArea.value.length<60){
            if(isSpeaking){
                process.resume()
                isSpeaking=false;
                speechBtn.innerText="Pause Speech"
            }else{
                process.pause()
                isSpeaking=true;
                speechBtn.innerText="Resume Spesch"
            }
        }
        setInterval(()=>{
            if(!process.speaking && !isSpeaking){
                isSpeaking=true;
                speechBtn.innerText="convert to speech"
                
            }
        })
        
    }else{
        speechBtn.innerText="convert to speech"
    }


})