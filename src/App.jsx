import "./App.css";
import { UserProvider } from "./components/UserContext";
import UserProfile from "./components/UserProfile";
import UserUpdateContext from "./components/UserUpdateContext";

function App() {
  return (
    <div>
      <UserProvider>
        <UserProfile />
        <UserUpdateContext />
      </UserProvider>
    </div>
  );
}

export default App;
