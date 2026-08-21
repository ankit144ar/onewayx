import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ReactComponent as Controller } from "../assests/images/controller.svg";
import { ReactComponent as PauseIcon } from "../assests/svg/pause-icon.svg";
import videoUrl from "../assests/videos/videos.mp4";
import "./Home.scss";

function Home() {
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
  return (
    <>
      <section className="hero-section">
        <div className="row row-1">
          <div className="col col-7 col-a">
            <div className="video">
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
          <div className="col col-5 col-b">
            <h2 className="heading">
              BRING YOUR <br />
              BRAND EXPERIENCE
              <br /> TO LIFE
            </h2>
            <p className="text">
              Transform your 2D websites into 3D immersive virtual stores
            </p>
            <Link to="/play-around" className="button">
              <Controller />
              <span>Play Around</span>
            </Link>
            <p className="subtext">No obligations, let’s have some fun.</p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
