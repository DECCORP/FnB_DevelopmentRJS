import { useLocation } from 'react-router-dom';
import { AiOutlineMinus } from 'react-icons/ai';
import { useShareUsersContext } from '../../../../Context/ShareUsersProvider';
import { useAppContext } from '../../../../Context/AppProvider';
import { Modal } from '../../../Common';
import RalatedEmployeeServices from '../../../../Services/RelatedEmployee.service';

function RemoveUserShared({ itemRemove, requirementDocNo }) {
  const { setShareUsersList } = useShareUsersContext();
  const { setLoading, setNotic } = useAppContext();
  const { id: idsql, pw: pwsql } = useLocation().state.params.tb[0];

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await RalatedEmployeeServices.removeUserShared({
        idsql,
        pwsql,
        requirementDocNo,
        UserID: itemRemove.UserID,
      });
      setShareUsersList((pre) =>
        pre.filter((user) => user.UserID !== itemRemove.UserID)
      );
    } catch (err) {
      setNotic({
        result: 'error',
        message: err.message,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal>
      <Modal.Open
        className="hover:bg-stone-300 hover:text-[#fff] rounded-2xl"
        title={<AiOutlineMinus />}
        opens="remove-user-shared"
      ></Modal.Open>
      <Modal.Body
        name="remove-user-shared"
        title="Xóa người dùng khỏi danh sách chia sẻ"
        typeWModal="w"
        closeBtn="d"
        titleBtn="Yes"
        typeBtn="warning"
        handleSubmit={handleSubmit}
      >
        <span className="leading-relaxed">
          Bạn chắc chắn muốn xóa {itemRemove.UserID} khỏi danh sách không???
        </span>
      </Modal.Body>
    </Modal>
  );
}

export default RemoveUserShared;
