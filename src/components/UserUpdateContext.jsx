import { useContext, useState } from "react";
import { UserContext } from "./UserContext";
const UserUpdateContext = () => {
  const { updateUser } = useContext(UserContext);
  const [newName, setNewName] = useState("");
  const handelSubmit = (e) => {
    e.preventDefault();

    if (newName.trim()) {
      updateUser(newName);
      setNewName("");
    }
  };
  return (
    <div>
      <h1>Update User Name</h1>
      <form onSubmit={handelSubmit}>
        <input
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="enter new name"
        />
        <button type="submit">Submit </button>
      </form>
    </div>
  );
};

export default UserUpdateContext;
