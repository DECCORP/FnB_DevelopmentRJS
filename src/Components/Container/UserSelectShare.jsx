import { Avatar } from "antd";
import { RiCheckboxCircleFill } from "react-icons/ri";
import { useEffect, useState } from "react";
import { Input } from "../Common";
import { useShareUsersContext } from "../../Context/ShareUsersProvider";

function UserSelectShare({
  isMultiple = false,
  userList,
  selectedList,
  handleSelected,
}) {
  const [userFilter, setUsersFilter] = useState([]);
  const [textSearch, setTextSearch] = useState("");
  const { shareUsersList } = useShareUsersContext();

  const handleUserSelected = async (user) => {
    if (isMultiple) {
      if (selectedList.map((item) => item.UserID).includes(user.UserID)) {
        handleSelected((pre) =>
          pre.filter((item) => item.UserID !== user.UserID)
        );
      } else
        handleSelected((pre) => [...pre, { UserID: user.UserID, Role: 1 }]);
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
      const newData = userList.filter((item) => {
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
      setUsersFilter(userList);
    }
  };

  useEffect(() => {
    setUsersFilter(userList);

    return () => {
      handleSelected(shareUsersList.filter((item) => item.Role === 1));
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

            {selectedList.map((item) => item.UserID).includes(user.UserID) && (
              <RiCheckboxCircleFill color="#0ea5e9" size={20} />
            )}
          </div>
        );
      })}
    </div>
  );
}

export default UserSelectShare;
