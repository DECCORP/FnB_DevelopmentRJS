import { IoIosTrash } from "react-icons/io";
import Modal from "../../../Common/Modal";
import AccessData from "../../../../AccessData/AccessData";
import { useAppContext } from "../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import RequirementDocumentService from "../../../../Services/RequirementDocument.service";
import { getSQLInsertDE } from "../../../../Services/DocumentEntry.service";
import { TiCancel } from "react-icons/ti";
import UploadFileServices from "../../../../Services/UploadFile.service";
import { GrCopy } from "react-icons/gr";
export default function CopyBKTT({
  itemSelect,
  GetListDef,
  ResetValueColumn,
  PageF,
}) {
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();
  const {UploadFile: PathUploadFile,
    id: idsql, pw: pwsql, UserID: userID } = location.state.params.tb[0];

  const handleSubmit = async () => {
    setLoading(true);
    

    //Đánh số CBR5
    const cbr5Code = await AccessData.GenerateCBR5Code(
      idsql,
      pwsql,
      "BKTT",
      userID
    );

    if (!cbr5Code) {
      setNotic({
        result: "error",
        message: "Lỗi tạo mã BKTT!",
      });
      setLoading(false);
    }
   
    // let strSql = RequirementDocumentService.getSqlRequimentDocumentCoppy({
    //   idsql,
    //   pwsql,
    //   No:itemSelect.No,
    //   RequirementTypeNo:itemSelect.RequirementTypeNo,
    //   cbr5Code,
    //   Title:itemSelect.Title,
    // });
    let strSql="";
    [strSql] =
    await Promise.all([
      RequirementDocumentService.getSqlRequimentDocumentCoppy({
        idsql,
        pwsql,
        No:itemSelect.No,
        RequirementTypeNo:itemSelect.RequirementTypeNo,
        cbr5Code,
        Title:itemSelect.Title,
      }),
     
    ]);
    let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
    if (pC.value[0].toString() === "success") {
      ResetValueColumn();
      await GetListDef(PageF);
      setNotic({
        result: "success",
        message: `Bạn đã nhân bản bản kiểm tuân thủ ${itemSelect.No} thành công`,
      });
      setLoading(false);
      return { status: "success" };
    } else {
      setNotic({
        result: "error",
        message: `Lỗi không thể nhân bản ${pC.value[0]}`,
      });
    }
    setLoading(false);
  };
  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-[#0F3ED5]"
          title={<GrCopy size={18} color="#fff" />}
          opens="coppy-requirement"
        />
        <Modal.Body
          name="coppy-requirement"
          title="Nhân bản Bản kiểm tuân thủ"
          typeWModal="w"
          closeBtn="d"
          titleBtn="Yes"
          typeBtn="warning"
          handleSubmit={handleSubmit}
        >
          <span className="leading-relaxed">
            Bạn chắc chắn muốn nhân bản thông tin bản kiểm tuân thủ {itemSelect.No} không???
          </span>
        </Modal.Body>
      </Modal>
    </>
  );
}
