import { useEffect, useState } from "react";
import Modal from "../../../Common/Modal";
import * as IconsRi from "react-icons/ri";
import Input from "../../../Common/Input";
import Label from "../../../Common/Label";
import InputContainer from "../../../Container/InputContainer";
import moment from "moment";
import Loading from "../../../Common/Loading";
import AccessData from "../../../../AccessData/AccessData";
//import Notic from "../../Common/Notic";

function ProcessStepTypeUpdateRow({
  idsql,
  pwsql,
  initProcessStepType,
  GetListDef,
  ResetValueColumn,
  setNotic,
  PageF,
  userID
}) {
  const [tbProcessStepType, setTBProcessStepType] = useState(initProcessStepType);
  const [isLoading, setIsLoading] = useState(false);
  //const [notic, setNotic] = useState(null);

  useEffect(() => {
    setTBProcessStepType(initProcessStepType);
  }, [initProcessStepType?.RowID]);
  // useEffect(() => {
  //   setIsLoading(true);
  //   AccessData.GetDataTable(idsql, pwsql, strSQLStructureCode)
  //     .then((h) => {
  //       let p = h.value[0];
  //       if (p) {
  //         const ListData = p.map((item) => ({
  //           label: item.Code + " " + item.Description,
  //           value: item.Code,
  //           ...item,
  //         }));
  //         setNoSeries(ListData);
  //       }
  //     })
  //     .catch((err) => console.error(err))
  //     .finally(() => {
  //       setIsLoading(false);
  //     });
  // }, [idsql, pwsql]);

  // useEffect(() => {
  //   //setIsLoading(true);
  //   AccessData.GetDataTable(idsql, pwsql, strSQLStructureCode)
  //     .then((h) => {
  //       let p = h.value[0];
  //       if (p) {
  //         const ListData = p.map((item, index) => {
  //           if (item.Code === tbDMeetingDepartment.StructureCode) {
  //             setItemStructureCode(index);
  //           }
  //           return {
  //             label: item.Code + " " + item.Description,
  //             value: item.Code,
  //             ...item,
  //           };
  //         });
  //         setStructureList(ListData);
  //       }
  //     })
  //     .catch((err) => console.error(err))
  //     .finally(() => {
  //       //setIsLoading(false);
  //     });
  // }, [idsql, pwsql,tbDMeetingDepartment.RowID,tbDMeetingDepartment.StructureCode]);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setTBProcessStepType((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // const handleSelect = (name, value) => {
  //   setTBProcessGroup((pre) => ({
  //     ...pre,
  //     [name]: value,
  //   }));
  // };
  // const handleCheckbox = (name) => {
  //   setTBProcessGroup((pre) => ({
  //     ...pre,
  //     [name]: pre[name] === 1 ? 0 : 1,
  //   }));
  // };
  // const handleSelectStrucCode = (value) => {
  //   setItemStructureCode(value);
  //   setTBDMeetingDepartment((pre) => ({
  //     ...pre,
  //     StructureCode: StructureList[value].Code,
  //     //Name:NoSeries[value].Description,
  //     Volume:StructureList[value].Volume,
  //   }));

  // };
  const handleClearCustomer = () => {
    setTBProcessStepType(initProcessStepType);
    //setItemStructureCode();
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    let message = "";
    let result = "";
    if (tbProcessStepType.Name.length < 1) {
      result = "Error";
      message += "Bạn chưa nhập tên kiểu quy trình!!!.\r\n";
    }
    // if (AccessData.CheckValidString(tbProcessStepType.Name) !== true) {
    //   result = "Error";
    //   message += "Tên kiểu quy trình " + tbProcessStepType.Name + " không đúng!!!.\r\n";
    // }
    if (!moment(tbProcessStepType.PostingDate).isValid()) {
      result = "Error";
      message += "Lỗi định dạng ngày tạo!!!.\r\n";
    }
    if (result !== "") {
      setIsLoading(false);
      setNotic({
        result: result,
        message: message,
      });
      return;
    } else {
      let strSql = " UPDATE [ProcessStepType] set ";
      strSql +=
        "[Name] = N'" + AccessData.IsDBNULL(tbProcessStepType.Name, "") + "',";
      strSql +=
        "[LastDateModified] = N'" +
        AccessData.IsDBNULL(moment(new Date()).format("yyyy-MM-DD HH:mm"), "") +
        "',";
        strSql +=
        "[PostingDate] = N'" +
        AccessData.IsDBNULL(moment(tbProcessStepType.PostingDate).format("yyyy-MM-DD HH:mm"), "") +
        "',";
      strSql +=
        "[LastUserModified] = N'" +
        AccessData.IsDBNULL(userID, "") +
        "'";
      strSql += " WHERE [RowID] = " + tbProcessStepType.RowID;
      let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
      if (pC.value[0].toString() === "success") {
        ResetValueColumn();
        await GetListDef(PageF);
        setIsLoading(false);
        setNotic({
          result: "success",
          message: `Bạn đã cập nhật ${tbProcessStepType.No} thành công!!!`,
        });
        return { status: "success" };
      } else {
        setNotic({
          result: "error",
          message: `Lỗi không thể cập nhật??? ${pC.value[0]}`,
        });
        setIsLoading(false);
      }
    }
  };

  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-orange-300 hover:bg-orange-400"
          title={<RiEdit2Line size={18} color="#fff" title="Chỉnh sửa" />}
          opens="edit-row"
          //   handleData={() => {
          //     setCustomer(itemSelect);
          //   }}
        />
        <Modal.Body
          name="edit-row"
          title="Chỉnh sửa dữ liệu"
          closeBtn
          titleBtn="Cập nhật"
          typeBtn="update"
          handleSubmit={handleSubmit}
          handleClear={handleClearCustomer}
        >
          <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tên kiểu bước quy trình:" required/>
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Name"
                  name="Name"
                  value={tbProcessStepType.Name}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Ngày tạo:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="PostingDate"
                  name="PostingDate"
                  type="datetime-local"
                  value={tbProcessStepType.PostingDate}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
          </div>
        </Modal.Body>
      </Modal>
      {isLoading && <Loading />}
      {/* {notic?.result ? (
        <>
          <div className="modal" id="md1">
            <div className="modaldiv2">
              <Notic
                type={0}
                title={notic.result === "success" ? "Thành công" : "Lỗi"}
                content={notic.message}
                typeW={notic.result === "success" ? "s" : "e"}
                clear={() => setNotic(null)}
              />
            </div>
          </div>
          <div className="opacity-70 fixed inset-0 z-40"></div>
        </>
      ) : null} */}
    </>
  );
}

export default ProcessStepTypeUpdateRow;
