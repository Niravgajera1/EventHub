// third-party
import { combineReducers } from "redux";
import { persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";

import snackbarReducer from "./slices/snackbar";
import menuReducer from "./slices/menu";
import accountReducer from "./accountReducer";
import userReducer from "./userReducer";
import blogReducer from "./blogReducer";
import dashboardReducer from "./dashboardReducer";
import settingsReducer from "./settingsReducer";
import notificationReducer from "./notificationReducer";
import subscriptionReducer from "./subscriptionReducer";
import supportTicketReducer from "./supportTicketReducer";
import categoryReducer from "./categoryReducer"; // Add category reducer
import languageReducer from "./languageReducer"; // Add category reducer
import labelsReducer from "./labelsReducer";
import productReducer from "./productReducer";
// ==============================|| COMBINE REDUCER ||============================== //

const reducer = combineReducers({
  auth: persistReducer(
    {
      key: "admin",
      storage,
      keyPrefix: "quickmart-",
    },
    accountReducer
  ),
  snackbar: snackbarReducer,
  menu: menuReducer,
  user: userReducer,
  blog: blogReducer,
  dashboard: dashboardReducer,
  settings: settingsReducer,
  notification: notificationReducer,
  subscription: subscriptionReducer,
  ticket: supportTicketReducer,
  categoryReducer: categoryReducer,
  languageReducer: languageReducer,
  labelsReducer: labelsReducer,
  productReducer:productReducer
});

export default reducer;
