
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Mic, MicOff, Wind, Heart } from "lucide-react";

function BirthdayCake() {
  const [blown, setBlown] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [micMessage, setMicMessage] = useState(
    "Blow into your microphone to put out the candles!"
  );

  const streamRef = useRef(null);
  const audioContextRef = useRef(null);
  const animationRef = useRef(null);

  const stopMicrophone = () => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
      animationRef.current = null;
    }

    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;

    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }

    setIsListening(false);
  };

  const extinguishCandles = () => {
    setBlown(true);
    setMicMessage("You did it! Make a wish, Patty! ♡");
    stopMicrophone();
  };

  const startMicrophone = async () => {
    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        setMicMessage(
          "Microphone access is unavailable. Use the button below instead!"
        );
        return;
      }

      const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;

      if (!AudioContextClass) {
        setMicMessage(
          "Your browser does not support microphone detection. Use the button below!"
        );
        return;
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
      });

      streamRef.current = stream;

      const audioContext = new AudioContextClass();
      audioContextRef.current = audioContext;

      await audioContext.resume();

      const analyser = audioContext.createAnalyser();
      analyser.fftSize = 2048;

      const source = audioContext.createMediaStreamSource(stream);
      source.connect(analyser);

      const samples = new Float32Array(analyser.fftSize);
      let consecutiveLoudFrames = 0;

      setIsListening(true);
      setMicMessage("Listening... Blow toward your screen!");

      const detectBlow = () => {
        analyser.getFloatTimeDomainData(samples);

        let sum = 0;

        for (const sample of samples) {
          sum += sample * sample;
        }

        const volume = Math.sqrt(sum / samples.length);

        if (volume > 0.12) {
          consecutiveLoudFrames += 1;
        } else {
          consecutiveLoudFrames = 0;
        }

        if (consecutiveLoudFrames >= 5) {
          extinguishCandles();
          return;
        }

        animationRef.current = requestAnimationFrame(detectBlow);
      };

      detectBlow();
    } catch (error) {
      console.error("Microphone error:", error);

      setIsListening(false);
      setMicMessage(
        "Microphone permission was unavailable. You can tap the button instead!"
      );

      stopMicrophone();
    }
  };

  useEffect(() => {
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }

      streamRef.current?.getTracks().forEach((track) => track.stop());

      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, []);

  return (
    <section id="cake" className="cake-section">
      <span className="section-label">A BIRTHDAY WISH FOR YOU</span>

      <h2>Make a wish, Babeee!</h2>

      <p className="cake-description">
        Here's a little hazelnut birthday cake with cherries on top just for you.
      </p>

      <motion.div
        className={`cake-display ${blown ? "cake-blown" : ""}`}
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <div className="cake">
          <div className="cake-candles">
            {[0, 1, 2, 3, 4].map((candle) => (
              <div className="candle" key={candle}>
                {!blown && (
                  <span className="flame" />
                )}
              </div>
            ))}
          </div>

          <div className="cake-cherries">
            <span />
            <span />
            <span />
          </div>

          <div className="cake-top" />
          <div className="cake-body">
            <div className="cake-icing" />
            <div className="cake-drips" />
            <div className="chocolate-shavings">
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
          </div>

          <div className="cake-plate" />
        </div>
      </motion.div>

      <div className="cake-controls">
        {!blown ? (
          <>
            <p className="cake-instruction">{micMessage}</p>

            <button
              className="cake-action-button"
              onClick={startMicrophone}
              disabled={isListening}
            >
              {isListening ? (
                <>
                  <Mic size={18} />
                  Listening...
                </>
              ) : (
                <>
                  <Mic size={18} />
                  Enable microphone
                </>
              )}
            </button>

            <button
              className="cake-secondary-button"
              onClick={extinguishCandles}
            >
              <Wind size={17} />
              Tap to blow candles
            </button>

            {isListening && (
              <button
                className="cake-stop-button"
                onClick={() => {
                  stopMicrophone();
                  setMicMessage("Microphone stopped. You can try again!");
                }}
              >
                <MicOff size={16} />
                Stop listening
              </button>
            )}
          </>
        ) : (
          <motion.div
            className="birthday-wish"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Heart className="wish-heart" fill="currentColor" />

            <h3>Happy Birthday My Love!</h3>

            <p>
              I hope this year brings you happiness,
              beautiful memories, and everything
              your heart wishes for.
            </p>

            <p className="wish-signature">
              You deserve all the happiness in the world. ♡
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}

export default BirthdayCake;
