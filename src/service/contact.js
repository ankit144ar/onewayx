import axios from "axios";
import ApiConfig from "../config/ApiConfig";
import { toast } from "react-toastify";

export const UserContactAdd = async (payload, setLoading) => {
  try {
    const resp = await axios.post(`${ApiConfig.addUserDetail}`, payload, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    if (resp?.data?.statusCode >= 200 && resp?.data?.statusCode < 300) {
      setLoading(false);
      return true;
    } else {
      throw resp;
    }
  } catch (e) {
    toast.error(e?.response?.data?.message || "Something Went Wrong", {
      autoClose: 2500,
    });
    setLoading(false);
    return false;
  }
};

export const UserFeedback = async (payload, setLoading) => {
  try {
    const resp = await axios.post(ApiConfig.addFeedback, payload, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    if (resp?.data?.statusCode >= 200 && resp?.data?.statusCode < 300) {
      setLoading(false); 
      return true;
    } else {
      throw new Error(`Request failed with status ${resp.status}`);
    }
  } catch (error) {
    if (error.response && error.response.status === 400) {
      toast.error(error?.response?.data?.message || "Bad request: Please check your input", {
        autoClose: 2500,
      });
    } else {
      toast.error(error?.response?.data?.message || "Something Went Wrong", {
        autoClose: 2500,
      });
    }
    setLoading(false);
    return false;
  }
};