$(document).ready(function() {
  // Feature detection for Speech APIs
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const speechSynthesis = window.speechSynthesis;

  // Check if Speech APIs are supported
  if (!SpeechRecognition || !speechSynthesis) {
    alert('Sorry! Your browser does not support the Web Speech API. Please use Chrome, Edge, or Safari.');
    $("#speakButton").prop('disabled', true);
    return;
  }

  // DOM elements
  const text = document.getElementById("field");
  const textResult = document.getElementById("result");

  // Speech synthesis setup
  let utterance = new SpeechSynthesisUtterance();

  // Speech recognition setup
  let recognition = new SpeechRecognition();
  recognition.continuous = true;
  recognition.interimResults = true;
  recognition.lang = "de-DE";

  // State management
  let final_transcript = "";
  let speaking = false;
  let recognizing = false;

  // Fade in headline
  $(".headline").fadeIn(1000);

  /**
   * Prepares and speaks the given text using Speech Synthesis API
   * @param {string} sText - The text to be spoken
   */
  const prepareUtterance = function(sText) {
    if (!sText || sText.trim() === '') {
      console.warn("No text to speak");
      return;
    }

    utterance = new SpeechSynthesisUtterance();
    utterance.lang = 'de-DE';
    utterance.text = sText;

    utterance.onstart = function() {
      speaking = true;
      console.log("Speech synthesis started");

      // Start recognition after a short delay to avoid capturing own voice immediately
      setTimeout(function() {
        try {
          recognition.start();
          recognizing = true;
          console.log("Recognition started");
        } catch (e) {
          console.error("Error starting recognition:", e);
        }
      }, 100);
    };

    utterance.onend = function() {
      console.log("Speech synthesis ended");
      speaking = false;
    };

    utterance.onerror = function(event) {
      console.error("Speech synthesis error:", event.error);
      speaking = false;
    };

    try {
      speechSynthesis.speak(utterance);
    } catch (e) {
      console.error("Error speaking:", e);
      speaking = false;
    }
  };

  // Button click handler
  $("#speakButton").on("click", function() {
    if (!speaking) {
      const inputText = text.value;
      if (inputText && inputText.trim() !== '') {
        prepareUtterance(inputText);
      } else {
        alert("Please enter some text first!");
      }
    } else {
      console.log("Already speaking!");
    }
  });

  // Recognition event handlers
  recognition.onstart = function() {
    recognizing = true;
    console.log("Recognition started");
  };

  recognition.onresult = function(event) {
    for (let i = event.resultIndex; i < event.results.length; ++i) {
      if (event.results[i].isFinal) {
        final_transcript += event.results[i][0].transcript;
        console.log("Recognition result:", final_transcript);
        textResult.innerHTML = final_transcript;
        $("#result").fadeIn(1000);

        try {
          recognition.stop();
        } catch (e) {
          console.error("Error stopping recognition:", e);
        }
      }
    }
  };

  recognition.onend = function() {
    recognizing = false;
    console.log("Recognition ended");

    const recognizedText = textResult.innerHTML;
    if (recognizedText && recognizedText.trim() !== '') {
      prepareUtterance(recognizedText);
    }
    final_transcript = "";
  };

  recognition.onerror = function(event) {
    console.error("Recognition error:", event.error);
    recognizing = false;

    if (event.error === 'no-speech') {
      console.log("No speech detected");
    } else if (event.error === 'audio-capture') {
      alert("No microphone was found. Please ensure a microphone is connected.");
    } else if (event.error === 'not-allowed') {
      alert("Microphone permission was denied. Please allow microphone access.");
    }
  };

  // Cleanup on page unload
  $(window).on('beforeunload', function() {
    if (recognizing) {
      recognition.stop();
    }
    if (speaking) {
      speechSynthesis.cancel();
    }
  });
});
