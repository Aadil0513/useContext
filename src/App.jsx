import React, { createContext, useContext } from "react";
import Context from "./Context";
import User from "./test/test1/User";


// 1) Context create
export const UserContext = createContext();

function App() {
  const user = "Muhammad Aadil";

  return (
    // 2) Provider use karke value pass karo
    <UserContext.Provider value={user}>
      {/* <Parent /> */}

      <Context/>
      {/* <User/> */}
    </UserContext.Provider>
  );
}

// function Parent() {
//   return <GrandChild />;
// }

// function Child() {
//   return <GrandChild />;
// }

// function GrandChild() {
//   // 3) useContext hook se direct value access karo
//   const user = useContext(UserContext);
//   return <h2>User: {user}</h2>;
// }

export default App;
