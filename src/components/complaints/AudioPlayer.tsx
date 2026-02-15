import { useRef, useState, useEffect, type ChangeEvent } from "react";
import { Play, Pause, Volume2, VolumeX, MoreVertical } from "lucide-react";

interface AudioPlayerProps {
    src: string;
}

const AudioPlayer = ({ src }: AudioPlayerProps) => {
    const audioRef = useRef<HTMLAudioElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [isMuted, setIsMuted] = useState(false);

    const togglePlay = () => {
        const audio = audioRef.current;
        if (!audio) return;

        if (isPlaying) {
            audio.pause();
        } else {
            audio.play();
        }
        setIsPlaying(!isPlaying);
    };

    const toggleMute = () => {
        if (audioRef.current) {
            audioRef.current.muted = !isMuted;
            setIsMuted(!isMuted);
        }
    };

    const handleTimeUpdate = () => {
        if (audioRef.current) {
            setCurrentTime(audioRef.current.currentTime);
        }
    };

    const handleLoadedMetadata = () => {
        if (audioRef.current) {
            setDuration(audioRef.current.duration);
        }
    };

    const handleSeek = (e: ChangeEvent<HTMLInputElement>) => {
        const time = parseFloat(e.target.value);
        if (audioRef.current) {
            audioRef.current.currentTime = time;
            setCurrentTime(time);
        }
    };

    const formatTime = (time: number) => {
        if (isNaN(time)) return "0:00";
        const minutes = Math.floor(time / 60);
        const seconds = Math.floor(time % 60);
        return `${minutes}:${seconds.toString().padStart(2, "0")}`;
    };

    const handleDownload = () => {
        const link = document.createElement("a");
        link.href = src;
        link.download = src.split('/').pop() || "audio.mp3";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-[#E5E7EB] dark:bg-slate-800 w-full max-w-md shadow-sm border border-slate-200 dark:border-slate-700">
            <audio
                ref={audioRef}
                src={src}
                onTimeUpdate={handleTimeUpdate}
                onLoadedMetadata={handleLoadedMetadata}
                onEnded={() => setIsPlaying(false)}
            />

            {/* Play / Pause */}
            <button
                onClick={togglePlay}
                className="flex items-center justify-center text-slate-900 dark:text-white hover:text-orange-600 dark:hover:text-orange-500 transition-colors"
            >
                {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}
            </button>

            {/* Time Display */}
            <div className="text-xs font-medium font-mono text-slate-700 dark:text-slate-300 min-w-[70px] text-center">
                {formatTime(currentTime)} / {formatTime(duration)}
            </div>

            {/* Progress Bar */}
            <div className="flex-1 flex items-center">
                <input
                    type="range"
                    min="0"
                    max={duration || 0}
                    value={currentTime}
                    onChange={handleSeek}
                    className="w-full h-1.5 bg-slate-400 dark:bg-slate-600 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-slate-900 dark:[&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:rounded-full hover:[&::-webkit-slider-thumb]:scale-125 transition-all"
                />
            </div>

            {/* Volume Toggle */}
            <button onClick={toggleMute} className="text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white">
                {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
            </button>

            {/* More Options / Download */}
            <div className="relative group">
                <button className="text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white flex items-center">
                    <MoreVertical size={18} />
                </button>
                {/* Simple dropdown on hover/focus could go here, for now just a download trigger if they click */}
                <div className="absolute right-0 bottom-full mb-2 hidden group-hover:block bg-white dark:bg-slate-900 shadow-lg rounded-lg p-1 border border-slate-200 dark:border-slate-700 z-10">
                    <button
                        onClick={handleDownload}
                        className="px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md w-max whitespace-nowrap"
                    >
                        Download
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AudioPlayer;
