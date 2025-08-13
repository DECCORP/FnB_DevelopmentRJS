import { useEffect, useState } from "react";
import Modal from "../../Common/Modal";
import { RiEdit2Line } from "react-icons/ri";
import Input from "../../Common/Input";
import Label from "../../Common/Label";
import InputContainer from "../../Container/InputContainer";
import SelectList from "../../Common/SelectList";
import { Select } from "antd";
import {
  strSQLArea,
  strSQLOrganization,
  strSQLBlockedReason,
  strSQLStructureCode,
} from "../../../SQLQueries/DMeetingDepartmentQueries";
import moment from "moment";
import Checkbox from "../../Common/Checkbox";
import Loading from "../../Common/Loading";
import AccessData from "../../../AccessData/AccessData";
//import Notic from "../../Common/Notic";

function DMeetingDepartmentUpdateRow({
  idsql,
  pwsql,
  initDMeetingDepartment,
  listDef,
  GetListDef,
  ResetValueColumn,
  setNotic,
  PageF,
  userID,
}) {
  const [tbDMeetingDepartment, setTBDMeetingDepartment] = useState(
    initDMeetingDepartment
  );
  const [itemStructureCode, setItemStructureCode] = useState();
  const [StructureList, setStructureList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  //const [notic, setNotic] = useState(null);
  //const [Description, setDescription] = useState();
  const [checkValue, setCheckValue] = useState(0);


  useEffect(() => {
    setTBDMeetingDepartment(initDMeetingDepartment);
    fetchData();
  }, [initDMeetingDepartment?.RowID]);
  // useEffect(() => {
  //   fetchData();
  // }, [initDMeetingDepartment?.RowID]);
  const fetchData = async () => {
    //setIsLoading(true);
    try {
      let strSQLCheck = `select count(*) [checkExist] from [DMeeting] where [LocationCode]=N'${initDMeetingDepartment.Code}'`;

      const h = await AccessData.GetDataTable(idsql, pwsql, strSQLCheck);

      const check=h.value[0][0].checkExist;
      setCheckValue(check)
      //console.log(check)
    } catch (err) {
      console.error(err);
    } finally {
      //setIsLoading(false);
    }
  };
  //console.log(tbDMeetingDepartment.Code)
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

  useEffect(() => {
    //setIsLoading(true);
    AccessData.GetDataTable(idsql, pwsql, strSQLStructureCode)
      .then((h) => {
        let p = h.value[0];
        if (p) {
          const ListData = p.map((item, index) => {
            if (!tbDMeetingDepartment.StructureCode) {
              index = "";
              setItemStructureCode(index);
            } else {
              if (item.Code === tbDMeetingDepartment.StructureCode) {
                setItemStructureCode(index);
              }
            }
            return {
              label: item.Code + " " + item.Description,
              value: item.Code,
              ...item,
            };
          });
          setStructureList(ListData);
        }
      })
      .catch((err) => console.error(err))
      .finally(() => {
        //setIsLoading(false);
      });
  }, [
    idsql,
    pwsql,
    tbDMeetingDepartment?.RowID,
    tbDMeetingDepartment?.StructureCode,
  ]);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setTBDMeetingDepartment((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSelect = (name, value) => {
    setTBDMeetingDepartment((pre) => ({
      ...pre,
      [name]: value,
    }));
  };
  const handleCheckbox = (name) => {
    // setTBDMeetingDepartment(pre => ({...pre, BlockedReason: ""}));
    setTBDMeetingDepartment((pre) => ({
      ...pre,
      BlockedReason: "",
      [name]: pre[name] === 1 ? 0 : 1,
    }));
  };
  const handleSelectStrucCode = (value) => {
    setItemStructureCode(value);
    setTBDMeetingDepartment((pre) => ({
      ...pre,
      StructureCode: StructureList[value].Code,
      //Name:NoSeries[value].Description,
      Volume: StructureList[value].Volume,
    }));
  };
  const handleClearCustomer = () => {
    setTBDMeetingDepartment(initDMeetingDepartment);
    //setItemStructureCode();
  };
  //console.log(itemStructureCode)
  const handleSubmit = async () => {
    setIsLoading(true);
    let message = "";
    let result = "";
    // let strSQL = `select [LocationCode] from [DMeeting] where [LocationCode]=N'${tbDMeetingDepartment.Code}'`;
    let strSQL = `select count(*) [count],(select count(*) from [DMeeting] where [LocationCode]='${tbDMeetingDepartment.Code}') [checkExist] from [DMeeting] where [Status]!=100 and [Status]!=404  and [LocationCode]=N'${tbDMeetingDepartment.Code}'`;
    let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
    if (h) {
      let list = h.value[0][0].count;
      if (list > 0) {
        result = "error";
        //console.log(h.value[0][0].checkExist)
        setIsLoading(false);
        setNotic({
          result: result,
          message: "Phòng họp đang được sử dụng nên không được chỉnh sửa!!!",
        });
        return;
      }
    }
    let strSQL2 = `select count(*) [count] from [DepartmentStructureLine] where [DocumentNo]=N'${tbDMeetingDepartment.StructureCode}'`;
    let h2 = await AccessData.GetDataTable(idsql, pwsql, strSQL2);
    if (
      h2 &&
      tbDMeetingDepartment.StructureCode &&
      tbDMeetingDepartment.Code &&
      tbDMeetingDepartment.Name
    ) {
      let checkCount = h2.value[0][0].count;
      if (checkCount < 1) {
        result = "error";
        setIsLoading(false);

        setNotic({
          result: result,
          message: `Sơ đồ cấu trúc ${tbDMeetingDepartment.StructureCode} chưa thiết lập chỗ ngồi!!!`,
        });
        return;
      }
    }
    if (!result) {
      let CheckResult = listDef.filter((item) => {
        return (
          item.Code === tbDMeetingDepartment.Code &&
          parseInt(item.RowID) !== parseInt(tbDMeetingDepartment.RowID)
        );
      });
      if (CheckResult.length > 0) {
        result = "Error";
        message += "Mã " + tbDMeetingDepartment.Code + " đã tồn tại!!!.\r\n ";
      }
      if (AccessData.CheckValidString(tbDMeetingDepartment.Code) !== true) {
        result = "Error";
        message += "Mã " + tbDMeetingDepartment.Code + " không đúng!!!.\r\n";
      }
      if (tbDMeetingDepartment.Code.trim().length < 1) {
        result = "Error";
        message += "Bạn chưa nhập mã!!!.\r\n";
      }
      if (tbDMeetingDepartment.Name.trim().length < 1) {
        result = "Error";
        message += "Bạn chưa nhập tên phòng họp!!!.\r\n";
      }
      if (
        tbDMeetingDepartment.Volume.length < 1 ||
        parseInt(tbDMeetingDepartment.Volume) < 0
      ) {
        result = "Error";
        message += "Sức chứa tối đa không đúng!!!.\r\n";
      }
      if (
        parseInt(tbDMeetingDepartment.Blocked) === 1 &&
        !tbDMeetingDepartment.BlockedReason
      ) {
        result = "Error";
        message += "Bạn chưa chọn nguyên do khóa không thể sử dụng!!!.\r\n";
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
        if (h.value[0][0].checkExist < 1) {
       
          // strSql +=
          //   "[Code] = N'" +
          //   AccessData.IsDBNULL(tbDMeetingDepartment.Code, "") +
          //   "',";
          strSql +=
            "[Name] = N'" +
            AccessData.IsDBNULL(tbDMeetingDepartment.Name, "") +
            "',";
          strSql +=
            "[StructureCode] = N'" +
            AccessData.IsDBNULL(tbDMeetingDepartment.StructureCode, "") +
            "',";
          strSql +=
            "[Volume] = N'" +
            AccessData.IsDBNULL(tbDMeetingDepartment.Volume, "") +
            "',";
          strSql +=
            "[Area] = N'" +
            AccessData.IsDBNULL(tbDMeetingDepartment.Area, "") +
            "',";
          strSql +=
            "[Contact] = N'" +
            AccessData.IsDBNULL(tbDMeetingDepartment.Contact, "") +
            "',";
          strSql +=
            "[PhoneNumber] = N'" +
            AccessData.IsDBNULL(tbDMeetingDepartment.PhoneNumber, "") +
            "',";
          strSql +=
            "[OrganizationCode] = N'" +
            AccessData.IsDBNULL(tbDMeetingDepartment.OrganizationCode, "") +
            "',";
          strSql +=
            "[Blocked] = N'" +
            AccessData.IsDBNULL(tbDMeetingDepartment.Blocked, 0) +
            "',";
          strSql +=
            "[BlockedReason] = N'" +
            AccessData.IsDBNULL(tbDMeetingDepartment.BlockedReason, "") +
            "',";
          strSql +=
            "[Actived] = N'" +
            AccessData.IsDBNULL(tbDMeetingDepartment.Actived, 0) +
            "',";
       
        } else {
          // strSql +=
          //   "[Code] = N'" +
          //   AccessData.IsDBNULL(tbDMeetingDepartment.Code, "") +
          //   "',";

          strSql +=
            "[Blocked] = N'" +
            AccessData.IsDBNULL(tbDMeetingDepartment.Blocked, 0) +
            "',";
          strSql +=
            "[BlockedReason] = N'" +
            AccessData.IsDBNULL(tbDMeetingDepartment.BlockedReason, "") +
            "',";
        }
        let strSql2 = `UPDATE [DMeetingDepartment] set ${strSql}
          [LastDateModified] = '${moment(new Date()).format("yyyy-MM-DD HH:mm")}',
          [LastUserModified] = N'${AccessData.IsDBNULL(userID, "")}'
          WHERE [RowID] = ${tbDMeetingDepartment.RowID};
        `;

        let pC = await AccessData.SetDatabase(idsql, pwsql, strSql2);
        if (pC.value[0].toString() === "success") {
          ResetValueColumn();
          await GetListDef(PageF);
          setIsLoading(false);
          setNotic({
            result: "success",
            message: `Bạn đã cập nhật ${tbDMeetingDepartment.Code} thành công!!!`,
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
    }
  };

  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-orange-300 hover:bg-orange-400"
          title={
            <RiEdit2Line
              size={18}
              color="#fff"
              title="Chỉnh sủa dữ liệu"
            />
          }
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
            {/* <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã:" required />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Code"
                  name="Code"
                  value={tbDMeetingDepartment.Code}
                  onChange={handleChange}
                />
              </div>
            </InputContainer> */}
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tên:" required />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Name"
                  name="Name"
                  value={tbDMeetingDepartment.Name}
                  onChange={handleChange}
                  readOnly={checkValue>0||parseInt(initDMeetingDepartment.Blocked)===1?true:false}
                />
              </div>
            </InputContainer>
            {/* <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã kiểu sơ đồ chỗ ngồi:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="StructureCode"
                  name="StructureCode"
                  value={tbDMeetingDepartment.StructureCode}
                  onChange={handleChange}
                />
              </div>
            </InputContainer> */}
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã kiểu sơ đồ chỗ ngồi:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Select
                  className="w-full flex-wrap text-[13px]"
                  name={"StructureCode"}
                  // value={tbDMeetingDepartment.StructureCode}
                  value={itemStructureCode}
                  onChange={handleSelectStrucCode}
                  showSearch
                  optionFilterProp="children"
                  disabled={checkValue>0||parseInt(initDMeetingDepartment.Blocked)===1?true:false}

                >
                  {StructureList.map(({ label }, index) => {
                    return (
                      <Select.Option value={index} key={label}>
                        {label}
                      </Select.Option>
                    );
                  })}
                </Select>
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Sức chứa tối đa:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Volume"
                  name="Volume"
                  value={tbDMeetingDepartment.Volume}
                  onChange={handleChange}
                  type="number"
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Khu vực:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  value={tbDMeetingDepartment.Area}
                  name="Area"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLArea}
                  disabled={checkValue>0||parseInt(initDMeetingDepartment.Blocked)===1?true:false}

                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tên người quản lý:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Contact"
                  name="Contact"
                  value={tbDMeetingDepartment.Contact}
                  onChange={handleChange}
                  readOnly={checkValue>0||parseInt(initDMeetingDepartment.Blocked)===1?true:false}

                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="SĐT người quản lý:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="PhoneNumber"
                  name="PhoneNumber"
                  value={tbDMeetingDepartment.PhoneNumber}
                  onChange={handleChange}
                  readOnly={checkValue>0||parseInt(initDMeetingDepartment.Blocked)===1?true:false}

                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Chi, đảng bộ:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  value={tbDMeetingDepartment.OrganizationCode}
                  name="OrganizationCode"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLOrganization}
                  disabled={checkValue>0||parseInt(initDMeetingDepartment.Blocked)===1?true:false}

                />
              </div>
            </InputContainer>
            {/* <InputContainer><div className='w-1/4 pl-2'><Label name='Khóa không thể sử dụng:'/></div><div className='w-3/4 border-[#d6d6d6] border-b-[1px]'><Input id='Blocked' name='Blocked' value={tbDMeetingDepartment.Blocked} onChange={handleChange} /></div></InputContainer> */}
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Khóa không thể sử dụng:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Checkbox
                  value={tbDMeetingDepartment.Blocked}
                  onChange={() => handleCheckbox("Blocked")}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Nguyên do khóa:" required={parseInt(tbDMeetingDepartment.Blocked)===1?true:false} />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  value={tbDMeetingDepartment.BlockedReason}
                  name="BlockedReason"
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLBlockedReason}
                  disabled={parseInt(tbDMeetingDepartment.Blocked) === 1 ? false : true}
                />
              </div>
            </InputContainer>
            {/* <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Đã sử dụng ?:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Checkbox
                  value={tbDMeetingDepartment.Actived}
                  onChange={() => handleCheckbox("Actived")}
                />
              </div>
            </InputContainer> */}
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

export default DMeetingDepartmentUpdateRow;
