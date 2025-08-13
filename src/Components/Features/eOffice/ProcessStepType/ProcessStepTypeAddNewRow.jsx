import InputContainer from "../../../Container/InputContainer";
import * as IconsFa from "react-icons/fa6";
import Label from "../../../Common/Label";
import moment from "moment";
//import AccessData from '../../AccessData/AccessData';

import { useState, useEffect } from "react";
import Loading from "../../../Common/Loading";
import Modal from "../../../Common/Modal";
import Input from "../../../Common/Input";
// import { strSQLAccounttype,strSQLGLAccount,strSQLMark,strSQLOrd } from "../../../SQLQueries/FinancialBalanceSheet";

import AccessData from "../../../../AccessData/AccessData";
import Notic from "../../../Common/Notic";

function ProcessStepTypeAddNewRow({
  idsql,
  pwsql,
  initProcessStepType,
  // ResetValueColumn,
  GetListDef,
  PageF,
}) {
  //const [customer, setCustomer] = useState(initCustomer);
  const [tbProcessStepType, setTBProcessStepType] = useState(initProcessStepType);
  // const [itemStructureCode, setItemStructureCode] = useState();
  // const [StructureList, setStructurelist] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [notic, setNotic] = useState(null);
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
  //   setTBProcessGroup((pre) => ({
  //     ...pre,
  //     StructureCode: StructureList[value].Code,
  //     //StructureName: NoSeries[value].Description,
  //     Volume: StructureList[value].Volume,
  //   }));
  // };
  // console.log(StructureList);
  const handleClearCustomer = () => {
    setTBProcessStepType(initProcessStepType);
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
    if (result) {
      setIsLoading(false);
      setNotic({
        result: result,
        message: message,
      });
      return;
    } else {
      // const no = await AccessData.GenerateOrderNo(
      //   idsql,
      //   pwsql,
      //   "Customer",
      //   "AND [Type] = 1"
      // );
      let strcolin =
        "[No],[Name],[LastDateModified],[PostingDate],[LoginID],[LastUserModified]";
      let H = await AccessData.GetListColumnTableDatabase(
        idsql,
        pwsql,
        "ProcessStepType",
        strcolin
      );
      if (H) {
        let so = await AccessData.GenerateOrderNo(
          idsql,
          pwsql,
          "ProcessStepType",
          ""
        );
        let strSql = H.value[0];
        strSql = strSql.replaceAll("_0No0_", AccessData.IsDBNULL(so, ""));
        strSql = strSql.replaceAll(
          "_0Name0_",
          AccessData.IsDBNULL(tbProcessStepType.Name, "")
        );
        strSql = strSql.replaceAll(
          "_0LastDateModified0_",
          AccessData.IsDBNULL(tbProcessStepType.LastDateModified, "")
        );
        strSql = strSql.replaceAll(
          "_0PostingDate0_",
          AccessData.IsDBNULL(tbProcessStepType.PostingDate, "")
        );
        strSql = strSql.replaceAll(
          "_0LoginID0_",
          AccessData.IsDBNULL(tbProcessStepType.LoginID, "")
        );
        strSql = strSql.replaceAll(
          "_0LastUserModified0_",
          AccessData.IsDBNULL(tbProcessStepType.LastUserModified, "")
        );

        let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);

        if (pC.value[0].toString() === "success") {
          //ResetValueColumn();
          setTBProcessStepType(initProcessStepType);
          handleClearCustomer();
          await GetListDef(PageF);
          setNotic({
            result: "success",
            message: `Bạn đã thêm mới ${tbProcessStepType.No.toString()} thành công!!!`,
          });
          setIsLoading(false);
          return { status: "success" };
        } else {
          setNotic({
            result: "success",
            message: `Lỗi không thể thêm mới??? ${pC.value[0].toString()}`,
          });
          setIsLoading(false);
        }
      }
    }
  };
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
  //         setStructurelist(ListData);
  //       }
  //     })
  //     .catch((err) => console.error(err))
  //     .finally(() => {
  //       setIsLoading(false);
  //     });
  // }, [idsql, pwsql]);
  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-[#02c41c] hover:bg-green-600"
          title={<FaPlus size={18} color="#fff" title="Thêm mới dữ liệu" />}
          opens="add-row"
        ></Modal.Open>
        <Modal.Body
          name="add-row"
          title="Thêm mới dữ liệu"
          closeBtn
          titleBtn="Thêm mới"
          typeBtn="success"
          handleSubmit={handleSubmit}
          handleClear={handleClearCustomer}
        >
          <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tên kiểu bước quy trình:" required />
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
                  type="datetime-local"
                  name="PostingDate"
                  value={tbProcessStepType.PostingDate}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>

          </div>
        </Modal.Body>
      </Modal>
      {isLoading && <Loading />}
      {notic?.result ? (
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
      ) : null}
    </>
  );
}

export default ProcessStepTypeAddNewRow;
