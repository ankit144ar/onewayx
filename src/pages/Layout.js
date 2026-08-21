import React, { useEffect, useState } from "react";
import { Outlet, Link } from "react-router-dom";
import Logo from "../assests/images/logo.svg";
import "./Layout.scss";
import "../components/Button.scss";
import { Dialog, IconButton, TextField, Tooltip } from "@mui/material";
import "./Dialog.scss";
import { ReactComponent as CloseIcon } from "../assests/svg/close-dialog-icon.svg";
import { ReactComponent as PlayIcon } from "../assests/svg/play-icon.svg";
import ReCAPTCHA from "react-google-recaptcha";
import { UserContactAdd } from "../service/contact";
import Loader from "../components/Loader";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useLocation } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import VideoPopup from "../components/VideoPopup";
import "react-toastify/dist/ReactToastify.css";
let automaticOpenDialogTimer;
function Layout() {
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [timerCount, setTimerCount] = React.useState(5);
  const [openDialog, setOpenDialog] = useState(false);
  const [playVideoPopup, setVideoPopup] = useState(false);

  const location = useLocation();

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setCurrentStep(1);
  };
  var rootElement = document.getElementById("root");
  if (openDialog) {
    rootElement.classList.add("blurred-background");
  } else {
    rootElement.classList.remove("blurred-background");
  }
  const togglePopup = () => {
    setOpenDialog((prevValue) => !prevValue);
    sessionStorage.setItem("popupOpened", "true");
    isLearnMoreOpened();
  };
  let dynamicHeader = null,
    dynamicHeader2 = null;
  if (location.pathname == "/play-around") {
    dynamicHeader = (
      <button className="play-icon-button" onClick={() => {setVideoPopup(!playVideoPopup)}}>
        <PlayIcon></PlayIcon>
      </button>
    );
  }
  function onChange(value) {
    console.log("Captcha value:", value);
  }

  const handlefinalSubmit = async (values, { resetForm }) => {
    setLoading(true);
    const data = await UserContactAdd(values, setLoading);
    if (data) {
      setCurrentStep(2);
    }
    setLoading(false);
  };

  const formik = useFormik({
    initialValues: {
      email: "",
      name: "",
      company: "",
    },
    enableReinitialize: true,
    validationSchema: Yup.object({
      email: Yup.string()
        .email("Please enter Email")
        .required("Please enter Email"),
      name: Yup.string().required("Name is required"),
      company: Yup.string(),
    }),
    onSubmit: handlefinalSubmit,
  });

  useEffect(() => {
    if (currentStep === 2) {
      let interval = setInterval(() => {
        setTimerCount((lastTimerCount) => {
          lastTimerCount <= 1 && clearInterval(interval);
          if (lastTimerCount <= 1) {
            setOpenDialog(false);
            clearForm();
            setCurrentStep(1);
            setTimerCount(5);
          }
          if (lastTimerCount <= 0) return lastTimerCount;
          return lastTimerCount - 1;
        });
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [currentStep]);

  let learnmoreOpened;

  isLearnMoreOpened();
  function isLearnMoreOpened() {
    learnmoreOpened = JSON.parse(sessionStorage.getItem("popupOpened"));
    if (!learnmoreOpened) {
      if (!automaticOpenDialogTimer) {
        automaticOpenDialogTimer = setTimeout(() => {
          setOpenDialog(true);
          clearTimeout(automaticOpenDialogTimer);
          sessionStorage.setItem("popupOpened", "true");
        }, 30000);
      }
    } else {
      clearTimeout(automaticOpenDialogTimer);
    }
  }

  const clearForm = () => {
    formik.resetForm({
      values: {
        email: "",
        name: "",
        company: "",
      },
    });
  };

  const handlePopup = (data) => {
    setVideoPopup(data);
  }
  return (
    <>
      {playVideoPopup && (
        <VideoPopup
          videoUrl={
            "https://conceptstorebucket.s3.amazonaws.com/appzlogic/Platform-Guide.mp4"
          }
          closePopup={handlePopup}
        />
      )}
      {loading && <Loader />}
      <div className={playVideoPopup ? `blurred` : ``}>
        <header
          className={
            location.pathname == "/play-around" ? "header-absolute" : "header"
          }
        >
          <nav>
            <ul>
              <li>
                <Link to="https://www.onewayx.com/" target="_blank">
                  <img src={Logo} alt="logo" />
                </Link>
              </li>
              <li className="flex-list-item">
                {dynamicHeader}
                <button onClick={togglePopup} className="button">
                  Learn More
                </button>
              </li>
            </ul>
          </nav>
        </header>

        <Outlet />
      </div>
      {openDialog && (
        <Dialog
          fullWidth={true}
          maxWidth={"xs"}
          // onClose={handleCloseDialog}
          open={openDialog}
          className="common-dialog-container"
        >
          {" "}
          <ToastContainer />
          <form onSubmit={formik.handleSubmit} noValidate>
            <IconButton
              className="close-dialog-icon-button"
              onClick={() => {
                togglePopup();
              }}
            >
              <Tooltip title="Close Dialog">
                <CloseIcon className="close-dialog-icon" />
              </Tooltip>
            </IconButton>
            {currentStep == 1 && (
              <div>
                <div className="dialog-title">Want to Learn More?</div>
                <div className="dialog-subTitle">Create your virtual store</div>
                <div className="dialog-input-container">
                  <TextField
                    className="common-input-field"
                    label="Your Full Name*"
                    type="text"
                    onChange={formik.handleChange}
                    value={formik.values.name}
                    name="name"
                    id="name"
                    error={formik.touched.name && Boolean(formik.errors.name)}
                    helperText={formik.touched.name && formik.errors.name}
                  />
                  <TextField
                    sx={{ margin: "20px 0" }}
                    className="common-input-field"
                    label="Your Email*"
                    type="email"
                    onChange={formik.handleChange}
                    value={formik.values.email}
                    name="email"
                    id="email"
                    error={formik.touched.email && Boolean(formik.errors.email)}
                    helperText={formik.touched.email && formik.errors.email}
                  />
                  <TextField
                    label="Your Company Name"
                    type="text"
                    className="common-input-field"
                    onChange={formik.handleChange}
                    value={formik.values.company}
                    name="company"
                    id="company"
                    error={
                      formik.touched.company && Boolean(formik.errors.company)
                    }
                    helperText={formik.touched.company && formik.errors.company}
                  />
                </div>
                {/* <div className="dialog-recaptcha">
                  <ReCAPTCHA
                    sitekey="6LfZv2wpAAAAALkpFpDjlVYhSTQ615oszgqcHT4k"
                    onChange={onChange}
                  />
                </div> */}
                <div className="dialog-submit-container">
                  <button className="dialog-input-submit" type="submit">
                    Submit
                  </button>
                </div>
              </div>
            )}
            {currentStep == 2 && (
              <div className="success-dialog">
                <div className="dialog-title no-line-height">
                  Your information has been successfully submitted.
                </div>
                <div className="dialog-subTitle">
                  Our team will reach out to you shortly. Thank you for your
                  interest, and we look forward to connecting with you!
                </div>
                <div className="dialog-submit-container">
                  <button
                    onClick={() => {
                      setCurrentStep(1);
                      setOpenDialog(false);
                    }}
                    className="dialog-input-submit"
                  >
                    Continue
                  </button>
                </div>
                <div className="button-redirection-text">
                  Auto close in {timerCount} sec
                </div>
              </div>
            )}
          </form>
        </Dialog>
      )}

      {/* {openDialog && (
         <ReactConfetti
         width={window.innerWidth}
         height={window.innerHeight}
         tweenDuration={1000}
       />
        // <CongratulationDialog
        //   openDialog={openDialog}
        //   handleCloseDialog={handleCloseDialog}
        //   setOpenDialog={setOpenDialog}
        // />
      )} */}

      {/* {openDialog && (
        <EmailDialog
          openDialog={openDialog}
          handleCloseDialog={handleCloseDialog}
          setOpenDialog={setOpenDialog}
        />
      )} */}
    </>
  );
}

export default Layout;
