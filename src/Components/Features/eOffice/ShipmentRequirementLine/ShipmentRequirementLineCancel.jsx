import { IoIosTrash } from "react-icons/io";
import Modal from "../../../Common/Modal";
import AccessData from "../../../../AccessData/AccessData";
import { useAppContext } from "../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import RequirementDocumentService from "../../../../Services/RequirementDocument.service";
import { getSQLInsertDE } from "../../../../Services/DocumentEntry.service";
import { TiCancel } from "react-icons/ti";
import { useState } from "react";

export default function ShipmentRequirementLineCancel({
  itemSelect,
  GetListDef,
  ResetValueColumn,
  PageF,
}) {
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();
  const { id: idsql, pw: pwsql, UserID: userID } = location.state.params.tb[0];
  //const [title,setTitle]=useState('abc')
  let title=''
  const handleSubmit = async () => {
    setLoading(true);
    let strSql = RequirementDocumentService.getSqlUpdateStatus({
      userID,
      requirement: itemSelect,
      status: 404,
    });
    if(itemSelect.RequirementTypeNo==="RMT00000001")
    {
      title='cấp sở - Công văn đi khác';
    }
    else if(itemSelect.RequirementTypeNo==="RMT00000006")
    {
      title='cấp Bộ - Ngang Bộ'
    }
    let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
    if (pC.value[0].toString() === "success") {
      ResetValueColumn();
      await GetListDef(PageF);
      setNotic({
        result: "success",
        message: `Bạn đã hủy thông tin công văn đi ${title} ${itemSelect.No} thành công`,
      });
      setLoading(false);
      return { status: "success" };
    } else {
      setNotic({
        result: "error",
        message: `Lỗi không thể xóa ${pC.value[0]}`,
      });
    }
    setLoading(false);
  };
  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-btnCancel"
          title={<TiCancel size={18} color="#fff" />}
          opens="cancel-qdqc"
        />
        <Modal.Body
          name="cancel-qdqc"
          title="Hủy thông tin Công văn đi"
          typeWModal="w"
          closeBtn="d"
          titleBtn="Yes"
          typeBtn="warning"
          handleSubmit={handleSubmit}
        >
          <span className="leading-relaxed">
            {itemSelect.RequirementTypeNo === "RMT00000001" && (
              <>
                Bạn chắc chắn muốn hủy thông tin công văn đi cấp sở - Công văn đi khác {itemSelect.No}{" "}
                không???
              </>
            )}
            {itemSelect.RequirementTypeNo === "RMT00000006" && (
              <>
                Bạn chắc chắn muốn hủy thông tin công văn đi cấp Bộ - Ngang Bộ {itemSelect.No}{" "}
                không???
              </>
            )}
          </span>
        </Modal.Body>
      </Modal>
    </>
  );
}
