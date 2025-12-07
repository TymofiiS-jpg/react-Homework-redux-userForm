import React from "react";
import { Provider } from "react-redux";
import store from "./redux/store";
import "./App.css";
import User from "./components/User";

import UserForm from "./components/userForm";

function App() {
  return (
    <>
      <Provider store={store}>
        <div>
          <h1>React + Redux App</h1>
          <User />
          <UserForm />
        </div>
      </Provider>
    </>
  );
}

export default App;
