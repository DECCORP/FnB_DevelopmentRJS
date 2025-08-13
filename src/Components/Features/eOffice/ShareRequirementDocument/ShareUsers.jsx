import { useLocation } from 'react-router-dom';
import { useAppContext } from '../../../../Context/AppProvider';
import { Modal } from '../../../Common';
import { IoMdPersonAdd } from 'react-icons/io';
import { useEffect, useState } from 'react';
import UserSetupServices from '../../../../Services/UserSetup.service';
import AccessData from '../../../../AccessData/AccessData';
import UserSelectShare from '../../../Container/UserSelectShare';
import { useShareUsersContext } from '../../../../Context/ShareUsersProvider';

function ShareUsers({ requirementDoc, trigger }) {
  const { shareUsersList, setShareUsersList, setShareUsersListTrigger } =
    useShareUsersContext();
  const { setLoading, setNotic } = useAppContext();
  const {
    id: idsql,
    pw: pwsql,
    UserID: userID,
  } = useLocation().state.params.tb[0];
  const [users, setUsers] = useState([]);
  const [userSelected, setUserSelected] = useState(shareUsersList);

  const getAllUsers = async () => {
    setLoading(true);
    const users = await UserSetupServices.getUsersWithoutApprovers({
      idsql,
      pwsql,
      DocumentNo: requirementDoc.No,
    });
    if (users.length > 0) {
      setUsers(users);
      // setUsersFilter(users);
    }
    setLoading(false);
  };

  const handleSubmit = async () => {
    setLoading(true);
    if (userSelected.length < 1) {
      setNotic({
        result: 'warning',
        message: `Bạn chưa chọn người chia sẻ`,
      });
      setLoading(false);
      return;
    } else {
      const strSql = await UserSetupServices.getSqlShareUsers({
        idsql,
        pwsql,
        requirementDoc,
        shareUsersList,
        userSelected,
        userID,
      });
      // console.log("old 2", shareUsersList);
      // console.log("new", userSelected);
      // console.log(strSql);
      if (strSql.length < 1) {
        setNotic({
          result: 'warning',
          message: 'Chưa có thay đổi!',
        });
        setLoading(false);
        return;
      }
      let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);

      if (pC.value[0].toString() === 'success') {
        // ResetValueColumn();
        // await GetListDef();
        setShareUsersList(userSelected);
        setShareUsersListTrigger(shareUsersList);
        setNotic({
          result: 'success',
          message: 'Chia sẻ thành công',
        });
        setLoading(false);
        return { status: 'success' };
      } else {
        setNotic({
          result: 'error',
          message: `Lỗi không chia sẻ ${pC.value[0]}`,
        });
      }
    }

    setLoading(false);
  };

  const handleClear = () => {
    setUserSelected(shareUsersList);
    //setTextSearch("");
  };
  useEffect(() => {
    getAllUsers();
  }, [trigger]);

  return (
    <Modal>
      <Modal.Open
        className="flex items-center"
        title={
          <>
            <IoMdPersonAdd /> Chọn
          </>
        }
        opens="share-users"
      ></Modal.Open>
      <Modal.Body
        name="share-users"
        title="Chia sẻ tờ trình"
        closeBtn
        titleBtn="Chọn"
        typeBtn="success"
        handleSubmit={handleSubmit}
        handleClear={handleClear}
      >
        <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
          <UserSelectShare
            isMultiple
            userList={users}
            shareUsersList={shareUsersList}
            selectedList={userSelected}
            handleSelected={setUserSelected}
          />
        </div>
      </Modal.Body>
    </Modal>
  );
}

export default ShareUsers;
