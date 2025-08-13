import { useEffect, useState } from "react";
import Modal from "../../Common/Modal";
import * as IconsMd from "react-icons/md";

import * as IconsRi from "react-icons/ri";
import Input from "../../Common/Input";
import Label from "../../Common/Label";
import { SelectList, Checkbox } from "../../Common";
import InputContainer from "../../Container/InputContainer";
import moment from "moment";
import Loading from "../../Common/Loading";
import AccessData from "../../../AccessData/AccessData";
//import Notic from "../../Common/Notic";
import { strSQLProcessGroup,GetMaxVersion,strSQLCheckCountRequirementType } from "../../../SQLQueries/RequirementTypeQueries";

function RequirementTypeUpdateRow({
  idsql,
  pwsql,
  initRequirementType,
  GetListDef,
  ResetValueColumn,
  setNotic,
  PageF,
  userID,
}) {
  const [tbRequirementType, setTBRequirementType] =
    useState(initRequirementType);
  const [isLoading, setIsLoading] = useState(false);
  //const [notic, setNotic] = useState(null);
  const [checkUpdateVersion, setCheckUpdateVersion] = useState(0);

  useEffect(() => {
    setTBRequirementType(initRequirementType);
  }, [initRequirementType?.RowID]);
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

  // const handleCheckbox = (name) => {
  //   setCheckUpdateVersion((pre) => ({
  //     ...pre,
  //     [name]: pre[name] === 1 ? 0 : 1,
  //   }));
  // };

  const handleCheckbox = () => {
    setCheckUpdateVersion((pre) => (pre === 1 ? 0 : 1));
  };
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
    setCheckUpdateVersion(0)
    setTBRequirementType(initRequirementType);
  
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    let message = "";
    let result = "";
    let checkValueEntry = await AccessData.GetDataTable(idsql, pwsql, strSQLCheckCountRequirementType(tbRequirementType.No));
    let CountRequire=checkValueEntry.value[0][0].Count
  
    if (tbRequirementType.Name.length < 1) {
      result = "Error";
      message += "Bạn chưa nhập tên yêu cầu!!!.\r\n";
    }
    if (tbRequirementType.ProcessGroupNo.length < 1) {
      result = "Error";
      message += "Bạn chưa chọn nhóm quy trình!!!.\r\n";
    }
    if (parseInt(CountRequire)>1 && tbRequirementType.ProcessGroupNo!=initRequirementType.ProcessGroupNo) {
      result = "Error";
      message +=
        `Nhóm quy trình khác với nhóm quy trình ở phiên bản khác của ${tbRequirementType.No}!!!.\r\n`;
    }
    if (!moment(tbRequirementType.PostingDate).isValid()) {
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
      let strSql;
      if (checkUpdateVersion === 0) {
        strSql = " UPDATE [RequirementType] set ";
        strSql +=
          "[Name] = N'" +
          AccessData.IsDBNULL(tbRequirementType.Name, "") +
          "',";
        strSql +=
          "[ProcessGroupNo] = N'" +
          AccessData.IsDBNULL(tbRequirementType.ProcessGroupNo, "") +
          "',";
        strSql +=
          "[LastDateModified] = N'" +
          AccessData.IsDBNULL(
            moment(new Date()).format("yyyy-MM-DD HH:mm"),
            ""
          ) +
          "',";
        strSql +=
          "[LastUserModified] = N'" + AccessData.IsDBNULL(userID, "") + "'";
        strSql += " WHERE [RowID] = " + tbRequirementType.RowID;
      } else {
        let strcolin =
          "[No],[ProcessGroupNo],[Version],[Name],[LastDateModified],[PostingDate],[LoginID],[LastUserModified]";
        let H = await AccessData.GetListColumnTableDatabase(
          idsql,
          pwsql,
          "RequirementType",
          strcolin
        );
        let checkValueEntry = await AccessData.GetDataTable(idsql, pwsql, GetMaxVersion(tbRequirementType.No));
        let MaxVersion=checkValueEntry.value[0][0].MaxVersion
        if(MaxVersion!=0||checkValueEntry.value[0].length>0)
          {
            MaxVersion+=1;
          }
        strSql = H.value[0];
        strSql = strSql.replaceAll(
          "_0No0_",
          AccessData.IsDBNULL(tbRequirementType.No, "")
        );
        strSql = strSql.replaceAll(
          "_0Name0_",
          AccessData.IsDBNULL(tbRequirementType.Name, "")
        );
        strSql = strSql.replaceAll(
          "_0ProcessGroupNo0_",
          initRequirementType.ProcessGroupNo
        );
        strSql = strSql.replaceAll(
          "_0Version0_",
          AccessData.IsDBNULL(MaxVersion, "")
        );
        strSql = strSql.replaceAll(
          "_0LastDateModified0_",
          AccessData.IsDBNULL(moment(new Date()).format("yyyy-MM-DD HH:mm"), "")
        );
        strSql = strSql.replaceAll(
          "_0PostingDate0_",
          AccessData.IsDBNULL( moment(new Date()).format("yyyy-MM-DD HH:mm"), "")
        );
        strSql = strSql.replaceAll(
          "_0LoginID0_",
          AccessData.IsDBNULL(userID, "")
        );
        strSql = strSql.replaceAll(
          "_0LastUserModified0_",
          AccessData.IsDBNULL(userID, "")
        );
      }

      let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
      if (pC.value[0].toString() === "success") {
        setCheckUpdateVersion(0)
        ResetValueColumn();
        await GetListDef(PageF);
        setIsLoading(false);
        setNotic({
          result: "success",
          message: parseInt(checkUpdateVersion)===0?`Bạn đã cập nhật ${tbRequirementType.No} thành công!!!`:`Bạn đã thêm phiên bản mới cho ${tbRequirementType.No} thành công!!!`,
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
          title="Chỉnh sửa yêu cầu/thêm mới phiên bản"
          closeBtn
          titleBtn={checkUpdateVersion==0?"Cập nhật":"Thêm phiên bản mới"}
          typeBtn="update"
          handleSubmit={handleSubmit}
          handleClear={handleClearCustomer}
        >
          <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
             <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Thêm mới phiên bản cho mã yêu cầu:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Checkbox
                  value={checkUpdateVersion}
                  onChange={handleCheckbox}
                />
              </div>
            </InputContainer>
           
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã yêu cầu:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="No"
                  name="No"
                  value={tbRequirementType.No}
                  readOnly
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tên yêu cầu:" required />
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
                  value={checkUpdateVersion?initRequirementType.ProcessGroupNo:tbRequirementType.ProcessGroupNo}
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLProcessGroup}
                  disabled={checkUpdateVersion?true:false}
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

export default RequirementTypeUpdateRow;
