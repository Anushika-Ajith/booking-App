import { RootState } from "./devStore";


export const selectCurrentUserStandalone = (state: RootState) => state.user;


let hostSelector: any;
try {
  hostSelector = require("host/userSlice").selectCurrentUser;
} catch (e) {
  hostSelector = null;
}


export const selectCurrentUserBridge = (state: RootState) => {
  return hostSelector ? hostSelector(state) : selectCurrentUserStandalone(state);
};
