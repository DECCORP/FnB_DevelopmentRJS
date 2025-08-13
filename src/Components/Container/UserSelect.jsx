import { Avatar } from "antd";
import { RiCheckboxCircleFill } from "react-icons/ri";
import { useEffect, useState } from "react";
import { Input } from "../Common";
import RalatedEmployeeServices from "../../Services/RelatedEmployee.service";
import { useLocation } from "react-router-dom";

function UserSelect({
  isMultiple = false,
  userList,
  selectedList,
  handleSelected,
  requirementDoc,
}) {
  const [users, setUsers] = useState([]);
  const [userFilter, setUsersFilter] = useState([]);
  const [textSearch, setTextSearch] = useState("");
  const { id: idsql, pw: pwsql } = useLocation().state.params.tb[0];

  const handleUserSelected = async (user) => {
    if (isMultiple) {
      if (selectedList.includes(user.UserID)) {
        handleSelected((pre) => pre.filter((item) => item !== user.UserID));
      } else handleSelected((pre) => [...pre, user.UserID]);
    } else {
      if (selectedList[0] === user.UserID) {
        handleSelected([]);
      } else handleSelected([user.UserID]);
    }
  };

  const handleSearch = (e) => {
    const text = e.target.value;
    setTextSearch(text);

    if (text) {
      const newData = users.filter((item) => {
        let te = ";";
        Object.keys(item).forEach((x) => {
          te += item[x] + ";";
        });
        te = te.toString().toLowerCase();
        const textData = text.replaceAll("%", ".*").toLowerCase();
        let regex = new RegExp(textData);
        return regex.test(te) === true;
      });
      setUsersFilter(newData);
    } else {
      setUsersFilter(users);
    }
  };

  const getUserApprovers = async (DocumentNo) => {
    const userApprovers =
      await RalatedEmployeeServices.getUserByDocumentNoAndRole({
        idsql,
        pwsql,
        DocumentNo,
        Role: [2],
      });
    const userIDApprovers = userApprovers.map((user) => user.UserID);
    setUsersFilter(
      userList.filter((user) => !userIDApprovers.includes(user.UserID))
    );
    setUsers(userList.filter((user) => !userIDApprovers.includes(user.UserID)));
  };

  useEffect(() => {
    getUserApprovers(requirementDoc?.No);
    return () => {
      // handleSelected([]);
      setTextSearch("");
    };
  }, []);

  return (
    <div className="h-[520px]">
      <p className="p-1 font-bold text-red-500">
        Đã chọn: {selectedList.length}
      </p>
      <Input
        value={textSearch}
        onChange={handleSearch}
        placeholder="Tìm kiếm..."
      />
      {userFilter.map((user) => {
        return (
          <div
            key={user.RowID}
            className="flex justify-between items-center bg-stone-100 p-2 my-2 rounded-lg cursor-pointer"
            onClick={() => handleUserSelected(user)}
          >
            <div className="flex gap-4 items-center">
              <Avatar
                style={{
                  backgroundColor: "#f59e0b",
                  verticalAlign: "middle",
                }}
                size="large"
                gap={4}
              >
                {user.Name.split(" ").pop().slice(0, 1)}
              </Avatar>
              <span>{user.Name}</span>
            </div>

            {selectedList.includes(user.UserID) && (
              <RiCheckboxCircleFill color="#0ea5e9" size={20} />
            )}
          </div>
        );
      })}
    </div>
  );
}

export default UserSelect;
