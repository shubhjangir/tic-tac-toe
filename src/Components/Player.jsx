import { useState } from "react";

export default function Player({
  initialName,
  symbol,
  isActive,
  onChangeName,
}) {
  const [playerName, setPlayerName] = useState(initialName);

  const [isEditing, setIsEditing] = useState(false);

  //let btnCaption = "Edit";  // another way is ternary operator

  function handleEditClick() {
    //setIsEditing(isEditing ? false : true);
    // setIsEditing(!isEditing); // should be true
    // setIsEditing(!isEditing); // should be false

    // this is not happeing because react schedule the state change

    setIsEditing((editing) => !editing);
    if (isEditing) {
      onChangeName(symbol, playerName);
    }
  }

  function handleChange(event) {
    //console.log(event);
    setPlayerName(event.target.value);
  }

  let editablePlayerName = (
    <span className={isEditing ? "player-name" : "undefined"}>
      {playerName}
    </span>
  );

  if (isEditing) {
    editablePlayerName = (
      <input
        type="text"
        required
        value={playerName}
        onChange={handleChange}
      ></input>
    );

    //btnCaption = "Save";
  }

  return (
    <li className={isActive ? "active" : undefined}>
      <span className="player">
        {editablePlayerName}
        <span className="player-symbol">{symbol}</span>
      </span>
      <button onClick={handleEditClick}>{isEditing ? "Save" : "Edit"}</button>
    </li>
  );
}
