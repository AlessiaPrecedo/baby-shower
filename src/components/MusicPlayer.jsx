import { useRef, useState } from "react";
import { Music2, Pause } from "lucide-react";

const songFile =
  "This Is Halloween (From Tim Burton's The Nightmare Before Christmas).mp3";
const songUrl = `/${encodeURIComponent(songFile)}`;

function MusicPlayer() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [error, setError] = useState("");

  const togglePlayback = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      return;
    }

    setError("");
    try {
      await audio.play();
    } catch {
      setError("No se pudo reproducir la canción. Intentá nuevamente.");
    }
  };

  return (
    <div className="music-player">
      <audio
        ref={audioRef}
        src={songUrl}
        preload="none"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
      />

      <button
        className="music-player__toggle"
        type="button"
        onClick={togglePlayback}
        aria-label={isPlaying ? "Pausar canción" : "Reproducir canción"}
        aria-pressed={isPlaying}
      >
        {isPlaying ? <Pause size={18} /> : <Music2 size={18} />}
        {isPlaying ? "Pausar canción" : "Escuchar canción"}
      </button>

      {error && (
        <p className="music-player__error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default MusicPlayer;
