import { useState, useEffect, useRef } from 'react';

// Declare SpeechRecognition and SpeechGrammarList to avoid TypeScript errors
declare global {
  interface Window {
    webkitSpeechRecognition: any;
    SpeechRecognition: any;
  }
}

function App() {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [status, setStatus] = useState('Idle');
  const recognitionRef = useRef<any>(null); // Use useRef to persist the recognition object

  useEffect(() => {
    // Check for browser compatibility
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setStatus('Browser not supported for Speech Recognition. Use Chrome or Edge.');
      return;
    }

    recognitionRef.current = new SpeechRecognition();
    recognitionRef.current.continuous = true; // Keep listening even if pauses
    recognitionRef.current.interimResults = true; // Show interim results
    recognitionRef.current.lang = 'ko-KR'; // Set language to Korean

    recognitionRef.current.onstart = () => {
      setIsListening(true);
      setStatus('Listening...');
    };

    recognitionRef.current.onresult = (event: any) => {
      let interimTranscript = '';
      let finalTranscript = '';

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcriptSegment = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscript += transcriptSegment;
        } else {
          interimTranscript += transcriptSegment;
        }
      }
      setTranscript(prev => prev + finalTranscript); // Append final results
      // You might want to display interim results differently or in a separate area
      // For now, only final results are appended to the main transcript.
      // If you want to show interim results, you would update another state here.
      console.log('Interim:', interimTranscript); // For debugging interim results
    };

    recognitionRef.current.onend = () => {
      setIsListening(false);
      setStatus('Idle');
      // If recognition stopped unexpectedly, and we still want to listen, we can restart
      // if (isListening) { // This check might be tricky with async state updates
      //   recognitionRef.current.start();
      // }
    };

    recognitionRef.current.onerror = (event: any) => {
      console.error('Speech recognition error', event);
      setIsListening(false);
      setStatus(`Error: ${event.error}`);
    };

    // Cleanup function
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []); // Empty dependency array means this runs once on mount

  const handleStartStop = () => {
    if (isListening) {
      recognitionRef.current.stop();
      setStatus('Stopping...');
    } else {
      setTranscript(''); // Clear transcript when starting new recognition
      recognitionRef.current.start();
    }
  };

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">음성 텍스트 변환</h1>

      <div className="card shadow-sm mb-4">
        <div className="card-body text-center">
          <button
            className={`btn btn-lg ${isListening ? 'btn-danger' : 'btn-primary'} rounded-pill`}
            onClick={handleStartStop}
            disabled={status.startsWith('Browser not supported')}
          >
            {isListening ? '녹음 중지' : '녹음 시작'}
          </button>
        </div>
        {status.startsWith('Browser not supported') && (
            <div className="alert alert-warning text-center mt-3" role="alert">
                {status}
            </div>
        )}
      </div>

      <div className="card shadow-sm mb-4">
        <div className="card-header">
          <h5 className="mb-0">인식된 텍스트</h5>
        </div>
        <div className="card-body">
          <p className="card-text">
            {transcript === '' ? '마이크 버튼을 눌러 음성 인식을 시작하세요.' : transcript}
          </p>
        </div>
      </div>

      <div className="card shadow-sm">
        <div className="card-body">
          <p className="mb-0"><strong>상태:</strong> {status}</p>
        </div>
      </div>
    </div>
  );
}

export default App;
