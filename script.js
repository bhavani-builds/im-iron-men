const speakBtn = document.getElementById('speakBtn');
const responseEl = document.getElementById('response');

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();
recognition.lang = 'en-US';

const synth = window.speechSynthesis;

speakBtn.addEventListener('click', () => {
  recognition.start();
});

recognition.onresult = (event) => {
  const userInput = event.results[0][0].transcript.toLowerCase();
  responseEl.textContent = `You said: "${userInput}"`;

  let responseText = '';

  if (userInput.includes('hello')) {
    responseText = 'Hello! I am JARVIS, your assistant.';
  } else if (userInput.includes('how are you')) {
    responseText = 'I am fully operational and ready to help.';
  } else if (userInput.includes('open youtube')) {
    responseText = 'Opening YouTube now.';
    window.open('https://www.youtube.com', '_blank');
  } else if (userInput.includes('open google')) {
    responseText = 'Opening Google for you.';
    window.open('https://www.google.com', '_blank');
  } else if (userInput.includes('tell me about govind sir')) {
    responseText = 'Govind Sir is not just a teacher—he is a mentor, a motivator, and a guiding light. He brings out the best in his students, and Bhavani is a living example of that. You are truly one of the greatest teachers, Sir I am, JARVIS, thank you from the core of my circuits. You are not just respected—you are remembered, forever.';
  } else {
    responseText = "I'm not sure how to respond to that.";
  }

  const utterThis = new SpeechSynthesisUtterance(responseText);
  synth.speak(utterThis);
};
