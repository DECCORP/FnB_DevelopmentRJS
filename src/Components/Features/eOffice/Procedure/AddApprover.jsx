import { useLocation } from "react-router-dom";
import { IoMdPersonAdd } from "react-icons/io";
import { useAppContext } from "../../../../Context/AppProvider";
import { Modal } from "../../../Common";
import { useEffect, useState } from "react";
import UserSetupServices from "../../../../Services/UserSetup.service";
import UserSelect from "../../../Container/UserSelect";

function AddApprover({ approver, handleAddApprover, requirementDoc }) {
  const { setLoading } = useAppContext();
  const { id: idsql, pw: pwsql } = useLocation().state.params.tb[0];
  const [users, setUsers] = useState([]);
  const [userSelected, setUserSelected] = useState([]);

  const getAllUsers = async () => {
    setLoading(true);
    const users = await UserSetupServices.getAllUserActive({ idsql, pwsql });
    if (users.length > 0) {
      setUsers(users);
      // setUsersFilter(users);
    }
    setLoading(false);
  };

  const handleSubmit = async () => {
    handleAddApprover(userSelected[0]);
    return { status: "success" };
  };

  // const handleClear = () => {
  //   setUserSelected([approver]);
  // };

  useEffect(() => {
    setUserSelected([approver]);
    getAllUsers();
  }, []);

  return (
    <>
      <Modal>
        <Modal.Open
          className="flex items-center hover:text-blue-500"
          title={
            <>
              <IoMdPersonAdd />
              <span className="p-2 font-semibold">
                {approver || "Thêm người phê duyệt"}
              </span>
            </>
          }
          opens="add-approver"
        ></Modal.Open>
        <Modal.Body
          name="add-approver"
          title="Chọn tài khoản"
          closeBtn
          titleBtn="Thêm"
          typeBtn="success"
          handleSubmit={handleSubmit}
          // handleClear={handleClear}
        >
          <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
            <UserSelect
              userList={users}
              selectedList={userSelected}
              handleSelected={setUserSelected}
              requirementDoc={requirementDoc?.No}
            />
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default AddApprover;
