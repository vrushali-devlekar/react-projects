import React from "react";

const UserList = () => {
  const users = [
    { id: 1, name: "vrushali", age: 22 },
    { id: 2, name: "vrushali", age: 24 },
    { id: 3, name: "vrushali", age: 26 },
  ];
  return (
    <div>
      {users.map(({ id, name, age }) => (
        <div>
          <li>Id: {id}</li>
          <li>Name: {name}</li>
          <li>Age: {age}</li>
        </div>
      ))}
    </div>
  );
};

export default UserList;
