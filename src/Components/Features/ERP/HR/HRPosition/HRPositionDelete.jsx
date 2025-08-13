import { IoIosTrash } from "react-icons/io";
import { useState } from "react";
import { Loading, Modal } from "../../../../Common";
import AccessData from "../../../../../AccessData/AccessData";

function HRPositionDelete({
  itemSelect,
  idsql,
  pwsql,
  GetListDef,
  ResetValueColumn,
  setNotic,
  PageF,
}) {
  const [isLoading, setIsLoading] = useState(false);
  const handleSubmit = async () => {
    setIsLoading(true);
    let strSql = ` UPDATE [HR Position] set [Status] = 104 WHERE [RowID] = ${itemSelect.RowID};`;
    let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
    if (pC.value[0].toString() === "success") {
      ResetValueColumn();
      await GetListDef(PageF);
      setNotic({
        result: "success",
        message: `Bạn đã hủy ${itemSelect.Code} thành công!!!`,
      });
      setIsLoading(false);
      return { status: "success" };

    } else {
      setNotic({
        result: "error",
        message: `Lỗi không thể hủy ${pC.value[0]}`,
      });
    }
    setIsLoading(false);
  };
  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-red-600 hover:bg-red-700" 
         title={<IoIosTrash size={18} color="#fff"  title="Hủy dữ liệu" />}
          opens="delete-row"
        />
        <Modal.Body
          name="delete-row"
          title="Hủy dữ liệu"
          typeWModal="w"
          closeBtn="d"
          titleBtn="Yes"
          typeBtn="warning"
          handleSubmit={handleSubmit}
        //   handleClear={handleClearCustomer}
        >
          <p className="leading-relaxed text-wrap">
            Bạn chắc chắn muốn hủy {itemSelect.Code}{" "}
            không???
          </p>
        </Modal.Body>
      </Modal>
      {isLoading && <Loading />}
      {}
    </>
  );
}

export default HRPositionDelete;
