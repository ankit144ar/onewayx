import { useRef, useEffect, useState } from "react";
import "./sound.css";
import useSoundStore from "./soundStore";
import useAudioContainer from "../../util/useAudioContainer";
import { ReactComponent as ShopIcon } from "../../../../assets/svg/bitcoin-icons_cart-outline.svg";
import playIcon from "../../../../assets/images/audible.png";
import muteIcon from "../../../../assets/images/muted.png";


const Players = ({ musicUrl }) => {
  const audioElement = useRef(null);
  const { isPlaying, isMuted, isCountDown } = useSoundStore();
  const { isProductCartOpen, audioUrl, playAudio } = useAudioContainer();

  const currentAudioUrl = isProductCartOpen && audioUrl ? audioUrl : musicUrl;

  useEffect(() => {
    if (audioElement.current) {
      if (isPlaying) {
        audioElement.current.play().catch((error) => {
          console.error("Error playing audio:", error);
        });
      } else {
        audioElement.current.pause();
      }
    }
  }, [isPlaying]);

  useEffect(() => {
    if (audioElement.current) {
      if (isCountDown) {
        audioElement.current.volume = 0.1;
      } else {
        audioElement.current.volume = 0.5;
      }
    }
  }, [isCountDown]);

  useEffect(() => {
    if (audioElement.current) {
      audioElement.current.muted = isMuted;
    }
  }, [isMuted]);

  useEffect(() => {
    if (audioElement.current) {
      // Pause, load new source, and play
      audioElement.current.pause();
      audioElement.current.load();
      audioElement.current.play().catch((error) => {
        console.error("Error playing new audio:", error);
      });
    }
  }, [currentAudioUrl, playAudio]); // Run this effect when musicUrl changes

  return (
    <div className="sound-control">
      <audio loop ref={audioElement}>
        <source src={currentAudioUrl} type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>
    </div>
  );
};

const SoundOnOffs = () => {
  const { openCart } = useAudioContainer();
  const { isMuted, setMuted } = useSoundStore();
  const [isMuteVisible, setMuteVisibity] = useState(0);
  const [isUnmuteVisible, setUnMuteVisibility] = useState(1);

  useEffect(() => {
    if (isMuted) {
      setUnMuteVisibility(0);
      setMuteVisibity(1);
    } else {
      setUnMuteVisibility(1);
      setMuteVisibity(0);
    }
  }, [isMuted]);
  return (
    <>
      <div
        className="shop_icon music_icon aaa"
        onClick={() => {
          openCart();
        }}
      >
        <ShopIcon
          style={{
            position: "absolute",
            zIndex: 10,
            width: "22px",
            height: "max-content",
          }}
        />
      </div>
      <div
        className="music_icon"
        onClick={() => {
          setMuted(!isMuted);
        }}
        style={{ right: "60px" }}
      >
        <img
          className="sound-icon-img hide-selection"
          style={{
            fontSize: 30,
            opacity: isUnmuteVisible,
            position: "absolute",
            zIndex: 10,
          }}
          src={playIcon}
        />
        <img
          className="sound-icon-img hide-selection"
          style={{
            fontSize: 30,
            opacity: isMuteVisible,
            position: "absolute",
            zIndex: 10,
          }}
          src={muteIcon}
        />
      </div>
    </>
  );
};

export { SoundOnOffs, Players };
