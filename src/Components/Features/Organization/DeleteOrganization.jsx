import { IoIosTrash } from "react-icons/io";
import Modal from "../../Common/Modal";
import { useState } from "react";
import AccessData from "../../../AccessData/AccessData";
import Loading from "../../Common/Loading";

function DeleteOrganization({
  itemSelect,
  idsql,
  pwsql,
  GetListDef,
  ResetValueColumn,
  PageF,
  setNotic,
}) {
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    setIsLoading(true);
    let tb = `[Organization]`;
    let strSql = `DELETE FROM [${tb}] WHERE [RowID] = ${AccessData.IsDBNULL(itemSelect.RowID, 0)};`;
    let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);


    if (pC.value[0].toString() === "success") {
      ResetValueColumn();
      await GetListDef(PageF);
      setNotic({
        result: "success",
        message: `Bạn đã xóa thông tin Chi, Đảng bộ ${itemSelect.OrganizationCode} thành công`,
      });
      setIsLoading(false);
      return { status: "success" };
    } else {
      setNotic({
        result: "error",
        // message: `Lỗi không thể xóa ${pC.value[0]}`,
        message: "Đã xảy ra lỗi! Vui lòng thử lại!",
      });
    }
    setIsLoading(false);
  };
  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-red-600 hover:bg-red-700" 
         title={<IoIosTrash size={18} color="#fff"  title="Xóa dữ liệu" />}
          opens="delete-organization"
        />
        <Modal.Body
          name="delete-organization"
          title="Xóa thông tin Chi, Đảng bộ"
          typeWModal="w"
          closeBtn="d"
          titleBtn="Yes"
          typeBtn="warning"
          handleSubmit={handleSubmit}
        >
          <span className="leading-relaxed">
            Bạn chắc chắn muốn xóa thông tin Chi, Đảng bộ{" "}
            {itemSelect.OrganizationCode} không???
          </span>
        </Modal.Body>
      </Modal>
      {isLoading && <Loading />}
    </>
  );
}

export default DeleteOrganization;
