import { useContext } from "react";
import { UserContext } from "./UserContext";

const UserProfile = () => {
  const { user } = useContext(UserContext);
  return (
    <div>
      UserProfile
      <p>{user.name}</p>
    </div>
  );
};

export default UserProfile;
