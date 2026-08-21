import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { Grid, TextField, Typography } from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import ApiConfig from "../../../helper/ApiConfig";
import { fetchData } from "../../../fetcher/fetchData";
import { Link } from "react-router-dom";
import useAuthStore from "../../../store/authStore";
import { ReactComponent as CloseIcon } from "../../../assets/svg/close-small.svg";
import { ReactComponent as PlusIcon } from "../../../assets/svg/plus-icon.svg";
import { ReactComponent as ArrowIcon } from "../../../assets/svg/arrow.svg";
import { ReactComponent as BackwardArrowIcon } from "../../../assets/svg/backwardArrow.svg";
import "../../../style/components/store/EnvStore.scss";
import "../../../style/components/game/Game.scss";
import "../../../style/components/store/SelectEnv.scss";

export default function SpinTheWheel() {
  const navigate = useNavigate();
  const { token, setLoading } = useAuthStore();
  const [couponFields, setCouponFields] = useState({ count: 0, fields: [] });
  const [gameData, setGameData] = useState(null);

  const style = {
    "& .MuiOutlinedInput-root": {
      "&.Mui-focused fieldset": {
        borderColor: "#EE3A24CC",
      },
    },
  };

  useEffect(() => {
    const getEnvDetails = async () => {
      setLoading(false);
      const response = await fetchData(
        `${ApiConfig.env}`,
        setLoading,
        "post",
        {},
        { authorization: `Bearer ${token}` }
      );
      if (response?.statusCode === 401 || response?.statusCode === 500) {
        navigate("/login");
      } else if (response?.data.statusCode === 200) {
        setGameData(response.data.data.gameMapping);
      }
      setLoading(true);
    };
    getEnvDetails();
  }, []);

  useEffect(() => {
    if (gameData !== null && gameData.game_id === 2) {
      const coupons = gameData.coupon_code;
      const couponArray = coupons.split(", ");

      gamificationFormik.setFieldValue(
        "triggerTime",
        gameData.trigger_limit || ""
      );
      gamificationFormik.setFieldValue("couponCode0", couponArray[0] || "");
      gamificationFormik.setFieldValue("couponCode1", couponArray[1] || "");

      if (couponArray.length > 1) {
        setCouponFields({
          count: 1,
          fields: [
            <TextField
              key={1}
              fullWidth
              placeholder="Enter Code"
              name={`couponCode1`}
              id={`couponCode1`}
              value={couponArray[1]}
              onChange={gamificationFormik.handleChange}
              InputProps={{
                endAdornment: (
                  <CloseIcon onClick={removeCouponFields} cursor={"pointer"} />
                ),
              }}
              sx={{
                margin: "0.70vw 0",
              }}
            />,
          ],
        });
      }
    }
  }, [gameData]);

  async function updateStep() {
    const response = await fetchData(
      `${ApiConfig.updateStep}`,
      setLoading,
      "PUT",
      { completed_step: 5 },
      { authorization: `Bearer ${token}` }
    );
    if (response?.data?.statusCode === 200) {
      navigate("/dashboard");
    }
  }

  const handleSubmit = async () => {
    var couponCodes = [];
    for (var key in gamificationFormik.values) {
      if (key.includes("couponCode") && gamificationFormik.values[key]) {
        couponCodes.push(gamificationFormik.values[key]);
      }
    }
    let data = {
      game_id: 2,
      player_time_limit: 1,
      is_active: gamificationFormik.values.is_active,
      trigger_limit: gamificationFormik.values.triggerTime,
      coupon_code: couponCodes.join(", "),
    };
    try {
      const response = await fetchData(
        ApiConfig.gameMapping,
        setLoading,
        "post",
        data,
        { authorization: `Bearer ${token}` }
      );
      if (response?.statusCode === 401 || response?.statusCode === 500) {
        navigate("/login");
      }
    } catch (error) {
      console.error("An error occurred while fetching data:", error);
    }
    // navigate(`/dashboard`);
    updateStep();
  };

  const gamificationFormik = useFormik({
    initialValues: {
      triggerTime: "",
      couponCode0: "",
      couponCode1: "",
      is_active: "",
    },
    validationSchema: Yup.object({
      triggerTime: Yup.string().required("Please enter a trigger time!"),
      couponCode0: Yup.string().required("Please enter a coupon code!"),
      is_active: Yup.string(),
    }),
    onSubmit: handleSubmit,
  });

  const addCouponFields = () => {
    let comp = (id) => {
      return (
        <TextField
          key={id}
          fullWidth
          placeholder="Enter Code"
          name={`couponCode${id}`}
          id={`couponCode${id}`}
          onChange={gamificationFormik.handleChange}
          InputProps={{
            endAdornment: (
              <CloseIcon onClick={removeCouponFields} cursor={"pointer"} />
            ),
          }}
          sx={{
            margin: "0.70vw 0",
          }}
        />
      );
    };
    if (couponFields.count < 1) {
      setCouponFields((prevState) => ({
        count: prevState.count + 1,
        fields: [...prevState.fields, comp(prevState.count + 1)],
      }));
    } else {
      return;
    }
  };

  const removeCouponFields = () => {
    gamificationFormik.setFieldValue("couponCode1", "");
    setCouponFields((prevState) => {
      if (prevState.count >= 0) {
        let fields = [...prevState.fields];
        fields.pop();
        return {
          count: prevState.count - 1,
          fields: [...fields],
        };
      } else {
        return;
      }
    });
  };

  return (
    <>
      <div
        style={{ position: "relative" }}
        className="env-store-add-product-heading"
      >
        <h2>Add Gamification</h2>
        <div className="stepper-container">
          <div className="stepper">
            <div className="round ">
              <Link to="/dashboard/select-enviroment">1</Link>
            </div>
            <div className="round">
              <Link to="/dashboard/select-store">2</Link>
            </div>
            <div className="round ">
              <Link to="/dashboard/customize-store">3</Link>
            </div>
            <div className="round active">4</div>
            <div className="round step-not-active">5</div>
          </div>
          <div>
            <p
              className="select-gamification"
              onClick={() => navigate("/dashboard/add-game")}
            >
              <span style={{ position: "relative", top: "0.14vw" }}>
                <BackwardArrowIcon style={{ margin: "0 0.15vw" }} />
              </span>
              <span>Select Gamification</span>
            </p>
          </div>
        </div>
      </div>
      <div className="spin-wheel-game-container">
        <div className="inner-game-container">
          <div className="store-heading">
            <h2>Customise Game</h2>
            <p>Spin the Wheel</p>
          </div>
          <form>
            <div className="trigger_limit">
              <Grid container>
                <Grid item lg={6} alignContent={"center"}>
                  <Typography className="trigger-time">Trigger Time</Typography>
                </Grid>
                <Grid item lg={6}>
                  <select
                    style={{ cursor: "pointer" }}
                    onChange={gamificationFormik.handleChange}
                    name="triggerTime"
                    id="triggerTime"
                    value={gamificationFormik.values.triggerTime}
                  >
                    <option value="" disabled defaultValue hidden>
                      - Select -
                    </option>
                    <option value="10">10 seconds</option>
                    <option value="30">30 seconds</option>
                    <option value="60">1 Minute</option>
                    <option value="300">5 Minutes</option>
                  </select>
                  {gamificationFormik.touched.triggerTime &&
                  gamificationFormik.errors.triggerTime ? (
                    <small
                      style={{
                        color: "#EE3A24CC",
                        fontSize: "11px",
                        fontWeight: "500",
                      }}
                    >
                      {gamificationFormik.errors.triggerTime}
                    </small>
                  ) : null}
                </Grid>
              </Grid>
            </div>
            <div className="coupon_code">
              <Grid container>
                <Grid item lg={6} alignContent={"center"}>
                  <Typography className="trigger-time">Coupon Code</Typography>
                </Grid>
                <Grid item lg={6}>
                  <TextField
                    sx={style}
                    placeholder="Enter Code"
                    value={gamificationFormik.values.couponCode0}
                    fullWidth
                    name="couponCode0"
                    id="couponCode0"
                    required
                    onChange={gamificationFormik.handleChange}
                    error={
                      gamificationFormik.touched.couponCode0 &&
                      Boolean(gamificationFormik.errors.couponCode0)
                    }
                    helperText={
                      gamificationFormik.touched.couponCode0 &&
                      gamificationFormik.errors.couponCode0
                    }
                    InputProps={{
                      endAdornment: (
                        <PlusIcon
                          onClick={addCouponFields}
                          cursor={"pointer"}
                        />
                      ),
                    }}
                  />
                </Grid>
                <Grid item lg={6} style={{ padding: "1.11vw 0 0 0" }}></Grid>
                <Grid
                  style={{ padding: "1.11vw 0 0 0" }}
                  item
                  lg={6}
                  flexDirection={"column"}
                  justifyContent={"flex-end"}
                >
                  {couponFields.count > 0 && couponFields.fields}
                </Grid>
              </Grid>
            </div>
            <div className="is_active">
              <Grid container>
                <Grid item lg={6} alignContent={"center"}>
                  <Typography className="trigger-time">
                    Is this the active game?
                  </Typography>
                </Grid>
                <Grid item lg={6}>
                  <select
                    style={{ cursor: "pointer" }}
                    onChange={gamificationFormik.handleChange}
                    name="is_active"
                    id="is_active"
                    value={gamificationFormik.values.is_active}
                  >
                    <option value="" disabled defaultValue hidden>
                      - Select -
                    </option>
                    <option value="0">No</option>
                    <option value="1">Yes</option>
                  </select>
                  {gamificationFormik.touched.is_active &&
                  gamificationFormik.errors.is_active ? (
                    <small
                      style={{
                        color: "#EE3A24CC",
                        fontSize: "11px",
                        fontWeight: "500",
                      }}
                    >
                      {gamificationFormik.errors.is_active}
                    </small>
                  ) : null}
                </Grid>
              </Grid>
            </div>
            <div className="spin-wheel-submit submit-btn">
              <button onClick={gamificationFormik.handleSubmit} type="button">
                Save and Launch
                <span>
                  <ArrowIcon />
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
