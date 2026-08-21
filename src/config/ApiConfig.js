export const BASE_URL = `${process.env.REACT_APP_BASE_URL}/backend/api/`;

let ApiConfig = {
  addUserDetail: `${BASE_URL}visitor/add`,
  addFeedback: `${BASE_URL}visitor/addFeedback`,
  getProducts: `${BASE_URL}common/products`
};

export default ApiConfig;
