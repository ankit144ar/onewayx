import React, { useState } from "react";
import { Tooltip } from "@mui/material";
import { ReactComponent as CloseIcon } from "../assests/svg/close-dialog-icon.svg";
import { ReactComponent as PauseIcon } from "../assests/svg/pause-icon.svg";
import "./VideoPopup.scss";
function VideoPopup({ videoUrl, closePopup }) {
  const [playState, setPlayState] = useState(true);
  let videoRef = document.querySelector("video");

  function pauseAndPlayVideo(event) {
    if (event.target.paused) {
      event.target.play();
      setPlayState(true);
    } else {
      event.target.pause();
      setPlayState(false);
    }
  }

  function close() {
    closePopup(false);
  }

  return (
    <>
      <div className="videoPopup">
        <div></div>
        <div className="video">
          <div>
            <Tooltip title="Close Dialog">
              <CloseIcon className="close-dialog-icon" onClick={() => {close()}} style={{cursor: 'pointer'}}/>
            </Tooltip>
            <video
              width="100%"
              height="100%"
              autoPlay
              muted
              loop
              onClick={pauseAndPlayVideo}
            >
              <source src={videoUrl} type="video/mp4" />
            </video>
          </div>
          {!playState ? (
            <PauseIcon
              className="pause-icon"
              onClick={() => {
                videoRef.play();
                setPlayState(true);
              }}
            ></PauseIcon>
          ) : null}
        </div>
      </div>
    </>
  );
}

export default VideoPopup;
