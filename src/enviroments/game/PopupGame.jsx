import React, { useEffect, useState } from "react";
import { Dialog } from "@mui/material";
import { ReactComponent as CloseIcon } from "../../assets/svg/bitcoin-icons_cross-filled.svg";
import { ReactComponent as Control } from "../../assets/svg/ion_game-controller-outline.svg";
import "react-toastify/dist/ReactToastify.css";
import useStore from "../gabar/util/3dstore";
import Quiz from "./Quiz";
import SpinWheelGame from "./SpinWheelGame";
import "../../style/components/three/game/NavigationInstruction.scss";
import Checkbox from '@mui/material/Checkbox';

function PopupGame(props) {
  const data = props.gameData;
  const [isPopupOpen, setPopupOpen] = useState(false);
  const [triggerPopup, setTriggerPopup] = useState(false);
  const [quizQuestion, setQuizQuestion] = useState([]);
  const [wheelData, setWheelData] = useState([]);
  const [wheelCoupon, setWheelCoupon] = useState("");
  const [quizCoupon, setQuizCoupon] = useState(data[0].coupon_code);
  const [counter, setCounter] = useState(1);
  const [isChecked, setIsChecked] = useState(false);
  const { isInstructionDone, setGamePopupOpen, setGamePopupClose } = useStore();

  const label = { inputProps: { 'aria-label': 'Checkbox demo' } };

  useEffect(() => {
    if (data[0].game_id === 1) {
      setQuizQuestion();
    }
    if (data[0].game_id === 2) {
      const coupons = data[0].coupon_code.split(",");
      let val2;
      if (coupons.length === 1) {
        val2 = [
          { option: "Try Again" },
          { option: "Prize zone" },
          { option: "Try Again" },
          { option: "Prize zone" },
          { option: "Try Again" },
          { option: "Prize zone" },
          { option: "Try Again" },
          { option: "Prize zone" },
          { option: "Try Again" },
          { option: "Prize zone" },
          { option: "Try Again" },
          { option: "Prize zone" },
          { option: "Try Again" },
          { option: "Prize zone" },
          { option: "Try Again" },
          { option: "Prize zone" },
        ];
      } else {
        val2 = [
          { option: "Try Again" },
          { option: "Prize zone 1" },
          { option: "Try Again" },
          { option: "Prize zone 2" },
          { option: "Try Again" },
          { option: "Prize zone 1" },
          { option: "Try Again" },
          { option: "Prize zone 2" },
          { option: "Try Again" },
          { option: "Prize zone 1" },
          { option: "Try Again" },
          { option: "Prize zone 2" },
          { option: "Try Again" },
          { option: "Prize zone 1" },
          { option: "Try Again" },
          { option: "Prize zone 2" },
        ];
      }
      setWheelData(val2);
    }

    // if (isInstructionDone) {
    //   if (!triggerPopup) {
    //     timeoutId = setTimeout(() => {
    //       setTriggerPopup(true);
    //       setPopupOpen(true);
    //     }, triggerTime * 1000);
    //   }
    // }
    // return () => {
    //   clearTimeout(timeoutId);
    // };
  }, []);

  useEffect(() => {
    let timeoutId;
    let triggerTime = data[0].trigger_limit;
    if (isInstructionDone) {
      if (!triggerPopup) {
        timeoutId = setTimeout(() => {
          setTriggerPopup(true);
          setPopupOpen(true);
          setGamePopupOpen();
        }, triggerTime * 1000);
      }
    }
    return () => {
      clearTimeout(timeoutId);
    };
  }, [isInstructionDone]);

  const handleCheckboxChange = (e) => {
    setIsChecked(e.target.checked);
  };

  const handelQuiz = (data) => {
    setWheelCoupon("");
    setQuizQuestion(JSON.parse(data.game_quiz_masters[0].question));
  };

  const handleWheel = (data) => {
    setWheelCoupon(data.coupon_code);
    setQuizQuestion([]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setCounter(2);
    if (data[0].game_id === 1) {
      handelQuiz(data[0]);
    } else {
      handleWheel(data[0]);
    }
  };

  return (
    <>
      <div
        className="icon-wrapper"
        onClick={() => {
          setGamePopupOpen();
          setPopupOpen(!isPopupOpen);
        }}
        style={{
          zIndex: "3",
          position: "absolute",
          top: "15px",
          right: "110px",
          cursor: "pointer",
          background:
            "radial-gradient(100% 100% at 0% 0%, rgba(53, 38, 38, 0.4) 0%, rgba(38, 26, 26, 0.1) 100%) ",
          borderRadius: "50%",
          width: "40px",
          height: "40px",
          padding: "10px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxSizing: "border-box",
        }}
      >
        <Control />
      </div>
      {isPopupOpen && (
        <Dialog
          fullWidth={true}
          maxWidth={"xl"}
          open={true}
          className={`navigation-instruction-dialog `}
        >
          <div className="close">
            <div
              className="close-icon"
              onClick={() => {
                setGamePopupClose();
                setPopupOpen(false);
              }}
            >
              <CloseIcon />
            </div>
          </div>

          {counter === 1 && (
            <form
              className="want-to-pay-game-container"
              onSubmit={handleSubmit}
            >
              <h3>WANT TO PLAY A GAME?</h3>
              <div className="navigation-instruction-wrapper">
                <input type="email" required placeholder="Enter your email*" />
              </div>
              <div className="terms-condition">
                {/* <input type="checkbox" onChange={handleCheckboxChange} id="checkbox" /> */}
                <Checkbox {...label}  onChange={handleCheckboxChange}  />
              
                <span>I agree to the <a href="#">Game T&Cs</a></span>
              </div>

              <div className="enter-btn">
                <button type="submit" disabled={!isChecked}>Submit & Play</button>
              </div>
            </form>
          )}

          {counter === 2 && (
            <div className="selected-game">
              {quizQuestion !== undefined && quizQuestion.length > 0 && (
                <Quiz questionBank={quizQuestion} coupon={quizCoupon} />
              )}
              {wheelCoupon.length > 0 && (
                <SpinWheelGame data={wheelData} coupon={wheelCoupon} />
              )}
            </div>
          )}
        </Dialog>
      )}
    </>
  );
}

export default PopupGame;