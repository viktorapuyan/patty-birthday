
import { useRef, useState } from "react";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";

function MusicPlayer() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);

  const songTitle = "Flightless Bird, American Mouth";
  const artist = "Iron & Wine";

  const togglePlay = async () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch (error) {
        console.error("Unable to play audio:", error);
      }
    }
  };

  const handleVolumeChange = (event) => {
    const newVolume = Number(event.target.value);
    setVolume(newVolume);

    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  };

  return (
    <div className="music-player">
      <audio
        ref={audioRef}
        src="/music/Iron & Wine - Flightless Bird, American Mouth.mp3"
        loop
        onEnded={() => setIsPlaying(false)}
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
      />

      <div className="music-info">
        <div className="music-icon">♫</div>

        <div className="music-details">
          <p className="music-title">{songTitle}</p>
          <p className="music-artist">{artist}</p>
        </div>

        {/* Animated music visualizer */}
        <div
          className={`music-visualizer ${isPlaying ? "playing" : ""}`}
          aria-label={isPlaying ? "Music playing" : "Music paused"}
        >
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>

        <button
          className="music-play-button"
          onClick={togglePlay}
          aria-label={isPlaying ? "Pause music" : "Play music"}
        >
          {isPlaying ? <Pause size={18} /> : <Play size={18} />}
        </button>
      </div>

      <div className="music-volume">
        {volume === 0 ? <VolumeX size={17} /> : <Volume2 size={17} />}

        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={handleVolumeChange}
          aria-label="Adjust music volume"
        />

        <span>{Math.round(volume * 100)}%</span>
      </div>
    </div>
  );
}

export default MusicPlayer;
