import InputContainer from "../../Container/InputContainer";
import * as IconsFa from "react-icons/fa6";
import Label from "../../Common/Label";
import moment from "moment";
//import AccessData from '../../AccessData/AccessData';

import { useState, useEffect } from "react";
import Loading from "../../Common/Loading";
import Modal from "../../Common/Modal";
import Input from "../../Common/Input";
import { SelectList } from "../../Common";
// import { strSQLAccounttype,strSQLGLAccount,strSQLMark,strSQLOrd } from "../../../SQLQueries/FinancialBalanceSheet";
import { strSQLProcessGroup } from "../../../SQLQueries/RequirementTypeQueries";
import AccessData from "../../../AccessData/AccessData";
import Notic from "../../Common/Notic";

function RequirementTypeAddNewRow({
  idsql,
  pwsql,
  initRequirementType,
  // ResetValueColumn,
  GetListDef,
  PageF,
}) {
  //const [customer, setCustomer] = useState(initCustomer);
  const [tbRequirementType, setTBRequirementType] =
    useState(initRequirementType);
  // const [itemStructureCode, setItemStructureCode] = useState();
  // const [StructureList, setStructurelist] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [notic, setNotic] = useState(null);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setTBRequirementType((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSelect = (name, value) => {
    setTBRequirementType((pre) => ({
      ...pre,
      [name]: value,
    }));
  };
 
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
    setTBRequirementType(initRequirementType);
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    let message = "";
    let result = "";

    if (tbRequirementType.Name.length < 1) {
      result = "Error";
      message += "Bạn chưa nhập tên yêu cầu!!!.\r\n";
    }
    if (tbRequirementType.ProcessGroupNo.length < 1) {
      result = "Error";
      message += "Bạn chưa chọn nhóm quy trình!!!.\r\n";
    }
    // if (AccessData.CheckValidString(tbRequirementType.Name) !== true) {
    //   result = "Error";
    //   message +=
    //     "Tên yêu cầu " + tbRequirementType.Name + " không đúng!!!.\r\n";
    // }
    if (!moment(tbRequirementType.PostingDate).isValid()) {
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
        "[No],[ProcessGroupNo],[Version],[Name],[LastDateModified],[PostingDate],[LoginID],[LastUserModified]";
      let H = await AccessData.GetListColumnTableDatabase(
        idsql,
        pwsql,
        "RequirementType",
        strcolin
      );
      if (H) {
        let so = await AccessData.GenerateOrderNo(
          idsql,
          pwsql,
          "RequirementType",
          ""
        );
        let strSql = H.value[0];
        strSql = strSql.replaceAll("_0No0_", AccessData.IsDBNULL(so, ""));
        strSql = strSql.replaceAll(
          "_0Name0_",
          AccessData.IsDBNULL(tbRequirementType.Name, "")
        );
        strSql = strSql.replaceAll(
          "_0ProcessGroupNo0_",
          AccessData.IsDBNULL(tbRequirementType.ProcessGroupNo, "")
        );
        strSql = strSql.replaceAll(
          "_0Version0_",
          AccessData.IsDBNULL(tbRequirementType.Version, "")
        );
        strSql = strSql.replaceAll(
          "_0LastDateModified0_",
          AccessData.IsDBNULL(tbRequirementType.LastDateModified, "")
        );
        strSql = strSql.replaceAll(
          "_0PostingDate0_",
          AccessData.IsDBNULL(tbRequirementType.PostingDate, "")
        );
        strSql = strSql.replaceAll(
          "_0LoginID0_",
          AccessData.IsDBNULL(tbRequirementType.LoginID, "")
        );
        strSql = strSql.replaceAll(
          "_0LastUserModified0_",
          AccessData.IsDBNULL(tbRequirementType.LastUserModified, "")
        );

        let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
        if (pC.value[0].toString() === "success") {
          //ResetValueColumn();
          setTBRequirementType(initRequirementType);
          handleClearCustomer();
          await GetListDef(PageF);
          setNotic({
            result: "success",
            message: `Bạn đã thêm mới ${so.toString()} thành công!!!`,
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
                <Label name="Tên yêu cầu:" required/>
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Name"
                  name="Name"
                  value={tbRequirementType.Name}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Nhóm quy trình:" required />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="ProcessGroupNo"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLProcessGroup}
                />
              </div>
            </InputContainer>
            {/* <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Phiên bản:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Version"
                  name="Version"
                  value={tbRequirementType.Version}
                  onChange={handleChange}
                />
              </div>
            </InputContainer> */}
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Ngày tạo:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="PostingDate"
                  name="PostingDate"
                  type="datetime-local"
                  value={tbRequirementType.PostingDate}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>

            {/* <InputContainer><div className='w-1/4 pl-2'><Label name='Đã sử dụng:'/></div><div className='w-3/4 border-[#d6d6d6] border-b-[1px]'><Input id='Actived' name='Actived' value={tbDMeetingDepartment.Actived} onChange={handleChange} /></div></InputContainer> */}
            {/* <InputContainer><div className='w-1/4 pl-2'><Label name='Ngày cập nhật:'/></div><div className='w-3/4 border-[#d6d6d6] border-b-[1px]'><Input id='LastDateModified' name='LastDateModified' value={tbDMeetingDepartment.LastDateModified} onChange={handleChange} /></div></InputContainer>
<InputContainer><div className='w-1/4 pl-2'><Label name='Người cập nhật:'/></div><div className='w-3/4 border-[#d6d6d6] border-b-[1px]'><Input id='LastUserModified' name='LastUserModified' value={tbDMeetingDepartment.LastUserModified} onChange={handleChange} /></div></InputContainer>
<InputContainer><div className='w-1/4 pl-2'><Label name='Người tạo:'/></div><div className='w-3/4 border-[#d6d6d6] border-b-[1px]'><Input id='LoginID' name='LoginID' value={tbDMeetingDepartment.LoginID} onChange={handleChange} /></div></InputContainer> */}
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

export default RequirementTypeAddNewRow;
