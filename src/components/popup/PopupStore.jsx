import { Tooltip } from "@mui/material";
import lightIcon from "../../assets/images/light_error.png";
import closeIcon from "../../assets/images/akar-icons_cross.png";
import "../../style/components/popup/PopupPage.scss";

function PopupStore(props) {
  const close = () => {
    props.closePopup(false);
  };

  const launch = () => {
    props.launch(true);
   close();
  }

  return (
    <div className="background popup">
      <div className="textContainer">
        <Tooltip title="Close Dialog">
          <img
            src={closeIcon}
            className="close-dialog-icon"
            onClick={close}
            style={{ cursor: "pointer" }}
            alt="close"
          />
        </Tooltip>
        <img src={lightIcon} alt="errorIcon" />
        <h2>Do you want to overwrite the current store ?</h2>
        <button
          className="button"
          type="button"
          onClick={() => {
           launch();
        }}
        >
         Yes
        </button>
      </div>
    </div>
  );
}

export default PopupStore;