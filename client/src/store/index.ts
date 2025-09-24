import { configureStore } from "@reduxjs/toolkit";
import couterReducer from "../Slice/couter"
import RandomReducer from "../Slice/Random"
import toggleReducer from "../Slice/toggle"
import loginReducer from "../Slice/Login"
import togglewidthReducer from "../Slice/width"
import modereducer from "../Slice/mode"
import languereducer from "../Slice/Langue"
import likeReducer from "../Slice/listlike"
export const store=configureStore({
    reducer:{couter:couterReducer,random:RandomReducer,toggle:toggleReducer,togglewidth:togglewidthReducer,login:loginReducer,mode:modereducer,langue:languereducer,like:likeReducer},
    devTools:true
});
export type RootState=ReturnType <typeof store.getState>;
export type RootDispatch=typeof store.dispatch;