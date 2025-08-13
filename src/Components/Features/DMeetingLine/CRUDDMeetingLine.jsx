import { useEffect, useState } from "react";
import moment from "moment";
import { Select } from "antd";
import { RiEdit2Line } from "react-icons/ri";
import { FaPlus } from "react-icons/fa";
import AccessData from "../../../AccessData/AccessData";
import InputContainer from "../../Container/InputContainer";
import {
  Label,
  Loading,
  Modal,
  Input,
  Notic,
  SelectList,
  Checkbox,
} from "../../Common";

import { IoIosTrash } from "react-icons/io";
import {
  strGetDepartmentStructureCode,
  strSQLPosition,
  strSQLUserID,strSQLOra,strSQLOraLevel,
} from "../../../SQLQueries/DMeetingQueries";
import DepartmentStructureLine from "../../Entities/DIOS/DepartmentStructureLine";
import SeatListContainer from "../../Container/SeatList";
import Annotation from "../../Common/Annotation";
import { BsInfo } from "react-icons/bs";



const columnTable = [
  "[Code]",
  "[UserID]",
  "[Email]",
  "[PhoneNumber]",
  "[Position]",
  "[QRCode]",
  "[OrganizationCode]",
  "[OrganizationLevel]",
  "[LocationCode]",
  "[CheckedIn]",
  "[CheckedInDate]",
  "[LastDateModified]",
  "[LastUserModified]",
  "[ChangeLocation]",
  "[LoginID]",
];

const formatDate = "yyyy-MM-DD HH:mm:ss";
function AddDMeetingLine({
  idsql,
  pwsql,
  ResetValueColumn,
  GetListItem,
  Page,
  userID,
  docNo,
  // setNotic,
  listDMeetingLine,
  changeListUser,
  setChangeListUser,
  ChangeDMeetingSelect
}) {
  
  const columnTableNoBracket = [
    "Code",
    "UserID",
    "Email",
    "PhoneNumber",
    "Position",
    "QRCode",
    "OrganizationCode",
    "OrganizationLevel",
    "LocationCode",
    "CheckedIn",
    "CheckedInDate",
    "LastDateModified",
    "LastUserModified",
    "ChangeLocation",
    "LoginID",
  ];
  const initDMeetingLine = {
    Code: "",
    UserID: "",
    Email: "",
    PhoneNumber: "",
    Position: 0,
    QRCode: "",
    OrganizationCode: "",
    OrganizationLevel: 0,
    LocationCode: "",
    CheckedIn: 0,
    CheckedInDate: "NULL",
    LastDateModified: moment(new Date()).format("yyyy-MM-DD HH:mm:ss"),
    LastUserModified: "",
    ChangeLocation: 0,
    LoginID: "",
  };
  const data = Object.keys(initDMeetingLine);
  const listTypeOf = [
    "" + typeof initDMeetingLine.Code,
    "" + typeof initDMeetingLine.UserID,
    "" + typeof initDMeetingLine.Email,
    "" + typeof initDMeetingLine.PhoneNumber,
    "" + typeof initDMeetingLine.Position,
    "" + typeof initDMeetingLine.QRCode,
    "" + typeof initDMeetingLine.OrganizationCode,
    "" + typeof initDMeetingLine.OrganizationLevel,
    "" + typeof initDMeetingLine.LocationCode,
    "" + typeof initDMeetingLine.CheckedIn,
    "" + typeof initDMeetingLine.CheckedInDate,
    "" + typeof initDMeetingLine.LastDateModified,
    "" + typeof initDMeetingLine.LastUserModified,
    "" + typeof initDMeetingLine.ChangeLocation,
    "" + typeof initDMeetingLine.LoginID,
  ];
  const [item, setItem] = useState(initDMeetingLine);
  const [itemUserID, setItemUserID] = useState();
  const [user, setUser] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [notic, setNotic] = useState(null);
  //const [changeListUser, setChangeListUser] = useState(false);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setItem((pre) => ({
      ...pre,
      [name]: value,
    }));
  };

  const handleSelect = (name, value) => {
    setItem((pre) => ({
      ...pre,
      [name]: value,
    }));
  };

  // const handleCheckbox = (name) => {
  //   setItem((pre) => ({
  //     ...pre,
  //     [name]: pre[name] === 1 ? 0 : 1,
  //   }));
  // };

  const handleSelectUserID = (value) => {
    setItemUserID(value);
    setItem((pre) => ({
      ...pre,
      UserID: AccessData.IsDBNULL(user[value].UserID, ""),
      Email: AccessData.IsDBNULL(user[value].Email, "") ? AccessData.IsDBNULL(user[value].Email, ""):AccessData.IsDBNULL(user[value].eEmail, ""),
      PhoneNumber: AccessData.IsDBNULL(user[value].PhoneNumber, "")?AccessData.IsDBNULL(user[value].PhoneNumber, ""):AccessData.IsDBNULL(user[value].ePhoneNo, ""),
      OrganizationCode: AccessData.IsDBNULL(user[value].OrganizationCode, ""),
      OrganizationLevel: AccessData.IsDBNULL(user[value].OrganizationLevel, ""),
    }));
  };
  const handleClear = () => {
    setItem(initDMeetingLine);
    setItemUserID();
  };
  const handleSubmit = async () => {
    setIsLoading(true);
    setChangeListUser(false);
    item.Code = docNo;
    let result = "";
    let message = "";
    if (!item.UserID) {
      setIsLoading(false);
      setNotic({
        result: "error",
        message: "Bạn chưa nhập mã người tham dự!!!",
      });
      return;
    }
    if (!item.LocationCode) {
      setIsLoading(false);
      setNotic({
        result: "error",
        message: "Bạn chưa chọn ghế ngồi!!!",
      });
      return;
    }
    if (!item.Email) {
      setIsLoading(false);
      setNotic({
        result: "error",
        message: "Bạn chưa nhập e-mail!!!",
      });
      return;
    }
    if (!item.PhoneNumber) {
      setIsLoading(false);
      setNotic({
        result: "error",
        message: "Bạn chưa nhập số điện thoại!!!",
      });
      return;
    }
    if (listDMeetingLine.length > 0) {
      let CheckResult = listDMeetingLine.filter((itemDef) => {
        return itemDef.Code === item.Code && itemDef.UserID === item.UserID;
      });
      if (CheckResult.length > 0) {
        result = "Error";
        message += "Mã người tham dự " + item.UserID + " đã tồn tại!!!.\r\n ";
      }
      if (result) {
        setIsLoading(false);
        setNotic({
          result: result,
          message: message,
        });
        return;
      }
    }
    item.LoginID = userID;
    item.LastUserModified = userID;
    item.QRCode = `${item.UserID}+${docNo}+${item.LocationCode}+END`;
    item.LastDateModified = moment(new Date()).format("yyyy-MM-DD HH:mm:ss");
    // const no = await AccessData.GenerateOrderNo(
    //   idsql,
    //   pwsql,
    //   "DMeeting",
    //   ` and [Open] = 0`
    // );
    setIsLoading(false);
    let sqlInsert = await AccessData.SQLInsert(
      "DMeetingLine",
      columnTable,
      columnTableNoBracket,
      item,
      data,
      listTypeOf,
      idsql,
      pwsql
    );
    sqlInsert = sqlInsert.replaceAll("_0Code0_", docNo);
    let ts = "CONVERT(datetime,''),";
    sqlInsert = sqlInsert.replaceAll(ts, "");
    sqlInsert = sqlInsert.replaceAll("[CheckedInDate],", "");

    let sqlGrand = "";
    if(item.Position === "1") {//Người chủ trì
      sqlInsert += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"DMeeting","[HostCode]=N'"+AccessData.IsDBNULL(item.UserID,"")+"' ","[Code]=N'"+docNo+"';") +";";
    }
    if(item.Position === "9999") {
      //Phân quyền nếu là thư ký
      let strSQL = `select RowID, AttachFile, DocumentNo, [LoginID] from [DMeetingDocumentEntry] where [DocumentNo] = '${docNo}'`;
      let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
      let list = h.value[0];
      for(let i = 0; i < list.length;i++){       
        let strSQLGrand = `select RowID from DMeetingDocumentEntryGrand where RowID = ${list[i].RowID} and UserList = '${item.UserID}'`;
        let h2 = await AccessData.GetDataTable(idsql, pwsql, strSQLGrand)
        if(h2.value[0].length>0){
          sqlGrand += `update DMeetingDocumentEntryGrand 
          set [All] = 1, [Modified] = 1, [Read] = 1,
          [LastUserModified] = '${userID}',
          [LastDateModified] = '${moment(new Date()).format(formatDate)}' 
          where RowID = ${list[i].RowID} and UserList = '${item.UserID}';` 
        }  else {
          sqlGrand += `INSERT INTO DMeetingDocumentEntryGrand (RowID, UserList, [All], [Modified], [Read], [LastUserModified], [LastDateModified], [LoginID])
          VALUES (${list[i].RowID}, '${item.UserID}', 1, 1, 1, '${userID}', '${moment(new Date()).format(formatDate)}', '${list[i].LoginID}');`  
        }                 
      }
    }
    sqlInsert += ";" + sqlGrand;
    let pC = await AccessData.SetDatabase(idsql, pwsql, sqlInsert);
    if (pC.value[0].toString() === "success") {
      ResetValueColumn();
      await GetListItem(Page);
      await ChangeDMeetingSelect();
      setNotic({
        result: "success",
        message: `Bạn đã thêm mới người tham dự ${item.UserID} thành công!!!`,
      });
      handleClear();
      setIsLoading(false);
      setChangeListUser(true);
      return { status: "success" };
    } else {
      setNotic({
        result: "error",
        message: `Lỗi không thể thêm mới??? ${pC.value[0].toString()}`,
      });
      setIsLoading(false);
    }
    setIsLoading(false);
  };

  const [DSCode, setDSCode] = useState("");
  const getDSCode = () => {
    setIsLoading(true);
    //let str = strGetDepartmentStructureCode(docNo);
    //console.log(str);
    AccessData.GetDataTable(
      idsql,
      pwsql,
      strGetDepartmentStructureCode(docNo)
    ).then((data) => {
      let p = data.value[0];
      if (p) {
        const ListData = p.map((item) => ({
          value: item.StructureCode,
        }));
        setDSCode(ListData);
      }
    });
    setIsLoading(false);
  };
  
  useEffect(() => {
    getDSCode();
    setIsLoading(true);
    (async () => {
      await AccessData.GetDataTable(idsql, pwsql, strSQLUserID(docNo))
        .then((h) => {
          let p = h.value[0];
          if (p) {
            const ListData = p.map((item) => ({
              label: item.UserID + " " + item.Description,
              value: item.UserID,
              ...item,
            }));
            setUser(ListData);
          }
        })
        .catch((err) => console.error(err))
        .finally(() => {
          setIsLoading(false);
        });
      //await getListOrganizationCode();
      //await getListOrganizationLevel();
    })(); 
  }, [idsql, pwsql, changeListUser]);
  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-[#02c41c] hover:bg-green-600"
          title={<FaPlus size={18} color="#fff" title="Thêm mới dữ liệu" />}
          opens="add-dmeeting-line"
        ></Modal.Open>
        <Modal.Body
          name="add-dmeeting-line"
          title="Thêm mới dữ liệu"
          closeBtn
          titleBtn="Thêm mới"
          typeBtn="success"
          handleSubmit={handleSubmit}
          handleClear={handleClear}
        >
          <div className="flex flex-row flex-wrap items-center justify-start w-[800px] max-[799px]:w-full px-1">
            {/* <InputContainer><div className='w-1/4 pl-2'><Label name='Mã cuộc họp, hội nghị' /></div><div className='w-3/4 border-[#d6d6d6] border-b-[1px]'><Input id='Code' name='Code' value={item.Code} onChange={handleChange} /></div></InputContainer> */}
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Người tham dự" required />
              </div>
              <div className="w-3/4">
                <Select
                  className="w-full flex-wrap text-[13px]"
                  name={"UserID"}
                  value={itemUserID}
                  onChange={handleSelectUserID}
                  showSearch
                  optionFilterProp="children"
                >
                  {user.map(({ label }, index) => {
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
                <Label name="Email" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Email"
                  name="Email"
                  value={item.Email}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Số điện thoại" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="PhoneNumber"
                  name="PhoneNumber"
                  value={item.PhoneNumber}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Vai trò" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  value={item.Position}
                  name={"Position"}
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLPosition}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã chi, đảng bộ" />
              </div>
              <div className="w-3/4">
                {/* <Input
                  readOnly
                  id="OrganizationCode"
                  name="OrganizationCode"
                  value={item.OrganizationCode}
                /> */}
                <SelectList
                  value={item.OrganizationCode}
                  name={"OrganizationCode"} 
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLOra}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label  name="Cấp bậc, chức vụ" />
              </div>
              <div className="w-3/4">
                {/* <Input
                  readOnly
                  id="OrganizationLevel"
                  name="OrganizationLevel"
                  value={item.OrganizationLevel}
                /> */}
                 <SelectList
                  value={item.OrganizationLevel}
                  name={"OrganizationLevel"}
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLOraLevel}
                  />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Số ghế ngồi" required />
              </div>
              <div className="w-3/4 border-[#d6d6d6]">
                {/* <Input type='button' id='LocationCode' name='LocationCode' value={item.LocationCode} onChange={handleChange} /> */}
                <Modal>
                  <Modal.Open
                    className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                    title={"Chọn chỗ ngồi"}
                    opens="add-purchase-order-header-002"
                  ></Modal.Open>
                  <Modal.Body
                    name="add-purchase-order-header-002"
                    title="Chọn chỗ ngồi"
                    width="w-full"
                    titleBtn="Xác nhận"
                    typeBtn="success"
                    handleSubmit={async () => {
                      if (item.LocationCode === "") {
                        setNotic({
                          result: "error",
                          message: "Bạn chưa chọn chỗ ngồi!!!",
                        });
                        return;
                      }
                      return { status: "success" };
                    }}
                  >
                    <div className="mx-auto">
                      <Annotation />
                      <hr className="w-48 my-2 md:my-4 h-1 mx-auto bg-gray-100 border-0 rounded dark:bg-gray-700"></hr>
                      <DepartmentStructureLine
                        departmentStructureCode={AccessData.IsDBNULL( DSCode[0]?.value,"DS3")}
                        idsql={idsql}
                        pwsql={pwsql}
                        userID={userID}
                        setLoading={setIsLoading}
                        setNotic={setNotic}
                      >
                        <div className="w-full mt-4 flex flex-col items-center gap-4 h-[600px]">
                          <SeatListContainer
                            listDMeetingLine={listDMeetingLine}
                            setItem={setItem}
                            LocationCode={item.LocationCode}
                            type={1}
                          />
                        </div>
                      </DepartmentStructureLine>
                    </div>
                  </Modal.Body>
                </Modal>
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="QR Code" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  readOnly
                  id="QRCode"
                  name="QRCode"
                  value={`***********************`}
                />
              </div>
            </InputContainer>
            {/* <InputContainer><div className='w-1/4 pl-2'><Label name='Đã điểm danh' /></div><div className='w-3/4 border-[#d6d6d6] border-b-[1px]'>
              <Checkbox
                              value={item.CheckedIn}
                              onChange={() => handleCheckbox("CheckedIn")}
                            />
              </div></InputContainer> */}
            {/* <InputContainer><div className='w-1/4 pl-2'><Label name='Ngày cập nhật' /></div><div className='w-3/4 border-[#d6d6d6] border-b-[1px]'><Input id='LastDateModified' name='LastDateModified' value={item.LastDateModified} onChange={handleChange} /></div></InputContainer>
            <InputContainer><div className='w-1/4 pl-2'><Label name='Người cập nhật' /></div><div className='w-3/4 border-[#d6d6d6] border-b-[1px]'><Input id='LastUserModified' name='LastUserModified' value={item.LastUserModified} onChange={handleChange} /></div></InputContainer>
            <InputContainer><div className='w-1/4 pl-2'><Label name='Người tạo' /></div><div className='w-3/4 border-[#d6d6d6] border-b-[1px]'><Input id='LoginID' name='LoginID' value={item.LoginID} onChange={handleChange} /></div></InputContainer> */}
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
          <div className="opacity-30 fixed inset-0 z-40 bg-black"></div>
        </>
      ) : null}
    </>
  );
}
export function UpdateDMeetingLine({
  idsql,
  pwsql,
  ResetValueColumn,
  GetListItem,
  Page,
  itemSelect,
  setNotic,
  docNo,
  userID,
  listDMeetingLine,
  ChangeDMeetingSelect,
}) {
  const [item, setItem] = useState(itemSelect);
  const [itemUserID, setItemUserID] = useState();
  const [user, setUser] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const initDMeetingLine = {
    Code: "",
    UserID: "",
    Email: "",
    PhoneNumber: "",
    Position: 0,
    QRCode: "",
    OrganizationCode: "",
    OrganizationLevel: 0,
    LocationCode: "",
    CheckedIn: 0,
    CheckedInDate: "NULL",
    LastDateModified: moment(new Date()).format("yyyy-MM-DD HH:mm:ss"),
    LastUserModified: "",
    ChangeLocation: 0,
    LoginID: "",
  };
  const data = Object.keys(initDMeetingLine);
  const listTypeOf = [
    "" + typeof initDMeetingLine.Code,
    "" + typeof initDMeetingLine.UserID,
    "" + typeof initDMeetingLine.Email,
    "" + typeof initDMeetingLine.PhoneNumber,
    "" + typeof initDMeetingLine.Position,
    "" + typeof initDMeetingLine.QRCode,
    "" + typeof initDMeetingLine.OrganizationCode,
    "" + typeof initDMeetingLine.OrganizationLevel,
    "" + typeof initDMeetingLine.LocationCode,
    "" + typeof initDMeetingLine.CheckedIn,
    "" + typeof initDMeetingLine.CheckedInDate,
    "" + typeof initDMeetingLine.LastDateModified,
    "" + typeof initDMeetingLine.LastUserModified,
    "" + typeof initDMeetingLine.ChangeLocation,
    "" + typeof initDMeetingLine.LoginID,
  ];
  const handleChange = (e) => {
    const { name, value } = e.target;
    setItem((pre) => ({
      ...pre,
      [name]: value,
    }));
  };
  const handleSelect = (name, value) => {
    setItem((pre) => ({
      ...pre,
      [name]: value,
    }));
  };
  // const handleCheckbox = (name) => {
  //   setItem((pre) => ({
  //     ...pre,
  //     [name]: pre[name] === 1 ? 0 : 1,
  //   }));
  // };
  const handleClear = () => {
    setItem(itemSelect);
  };
  // const handleSelectUserID = (value) => {
  //   setItemUserID(value);
  //   setItem((pre) => ({
  //     ...pre,
  //     UserID: AccessData.IsDBNULL(user[value].UserID, ""),
  //     Email: AccessData.IsDBNULL(user[value].Email, ""),
  //     PhoneNumber: AccessData.IsDBNULL(user[value].PhoneNumber, ""),
  //     OrganizationCode: AccessData.IsDBNULL(user[value].OrganizationCode, ""),
  //     OrganizationLevel: AccessData.IsDBNULL(user[value].OrganizationLevel, ""),
  //   }));
  // };
  const handleSubmit = async () => {
    setIsLoading(true);
    item.Code = docNo;
    if (!item.UserID) {
      setIsLoading(false);
      setNotic({
        result: "error",
        message: "Bạn chưa nhập mã người tham dự!!!",
      });
      return;
    }
    if (!item.LocationCode) {
      setIsLoading(false);
      setNotic({
        result: "error",
        message: "Bạn chưa chọn ghế ngồi!!!",
      });
      return;
    }

    if(itemSelect.FileName && item.LocationCode !== itemSelect.LocationCode) {
      item.ChangeLocation = 1;
    }
    //item.LoginID = userID;
    item.LastUserModified = userID;
    item.LastDateModified = moment(new Date()).format("yyyy-MM-DD HH:mm:ss");
    item.QRCode = `${item.UserID}+${docNo}+${item.LocationCode}+END`;
    let sqlUpdate = await AccessData.sqlUpdate(
      "[DMeetingLine]",
      columnTable,
      item,
      data,
      listTypeOf
    );
    let sqlUpdateGrand = "";
    let sqlInsertGrand = "";    
    if (parseInt(item.Position) === 9999) {
      //Phân quyền nếu là thư ký
      let strSQL = `select RowID, AttachFile, DocumentNo, [LoginID] from [DMeetingDocumentEntry] where [DocumentNo] = '${docNo}'`;
      let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
      let list = h.value[0];
      for(let i = 0; i < list.length;i++){       
        let strSQLGrand = `select RowID from DMeetingDocumentEntryGrand where RowID = ${list[i].RowID} and UserList = '${item.UserID}'`;
        let h2 = await AccessData.GetDataTable(idsql, pwsql, strSQLGrand)
        if(h2.value[0].length>0){
          sqlUpdateGrand += `update DMeetingDocumentEntryGrand 
          set [All] = 1, [Modified] = 1, [Read] = 1,
          [LastUserModified] = '${userID}',
          [LastDateModified] = '${moment(new Date()).format(formatDate)}' 
          where RowID = ${list[i].RowID} and UserList = '${item.UserID}';` 
        }
        else {
          sqlInsertGrand += `INSERT INTO DMeetingDocumentEntryGrand (RowID, UserList, [All], [Modified], [Read], [LastUserModified], [LastDateModified], [LoginID])
          VALUES (${list[i].RowID}, '${item.UserID}', 1, 1, 1, '${userID}', '${moment(new Date()).format(formatDate)}', '${list[i].LoginID}');`
        }
      }
    }
    let sqlGrand = sqlUpdateGrand + sqlInsertGrand;
    

    sqlUpdate = sqlUpdate.replaceAll("[CheckedInDate] = N'',", "");
    if (parseInt(item.Position) === 1) {//Người chủ trì
      sqlUpdate += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"DMeeting","[HostCode]=N'"+AccessData.IsDBNULL(item.UserID,"")+"' ","[Code]=N'"+docNo+"';") +";";
    }
    sqlUpdate += ";" + sqlGrand;
    let pC = await AccessData.SetDatabase(idsql, pwsql, sqlUpdate);
    ResetValueColumn();
    if (pC.value[0].toString() === "success") {
      setNotic({
        result: "success",
        message: `Bạn đã cập nhật ${item.Code} - ${item.UserID} thành công!!!`,
      });
      await GetListItem(Page);
      await ChangeDMeetingSelect();
    } else {
      console.log(pC.value[0].toString());
      setNotic({
        result: "error",
        message: `Lỗi không thể cập nhật??? ${pC.value[0]}`,
      });
    }

    setIsLoading(false);
  };
  const [DSCode, setDSCode] = useState("");
  const getDSCode = () => {
    setIsLoading(true);
    AccessData.GetDataTable(
      idsql,
      pwsql,
      strGetDepartmentStructureCode(docNo)
    ).then((data) => {
      let p = data.value[0];
      if (p) {
        const ListData = p.map((item) => ({
          value: item.StructureCode,
        }));
        setDSCode(ListData);
      }
    });
    setIsLoading(false);
  };
  useEffect(() => {
    setItem(itemSelect);
  }, [itemSelect?.RowID]);

  useEffect(() => {
    getDSCode();
    //setIsLoading(true);
    AccessData.GetDataTable(idsql, pwsql, strSQLUserID(docNo))
      .then((h) => {
        let p = h.value[0];
        if (p) {
          const ListData = p.map((itemDef, index) => {
            if (itemDef.UserID === item.UserID) {
              setItemUserID(index);
            }
            return {
              label: itemDef.Description + " " + itemDef.UserID,
              value: itemDef.UserID,
              ...itemDef,
            };
          });
          setUser(ListData);
        }
      })
      .catch((err) => console.error(err))
      .finally(() => {
        //setIsLoading(false);
      });
  }, [idsql, pwsql, item.RowID, item.UserID]);

  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-orange-300 hover:bg-orange-400"
          title={<RiEdit2Line size={18} color="#fff" title="Chỉnh sửa" />}
          opens="update-dmeeting-line"
        ></Modal.Open>
        <Modal.Body
          name="update-dmeeting-line"
          title={"Chỉnh sửa người tham dự [" + item.UserID +"] " + item.Name}
          closeBtn
          titleBtn="Chỉnh sửa"
          typeBtn="update"
          handleSubmit={handleSubmit}
          handleClear={handleClear}
        >
          <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
            {/* <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Người tham dự" required />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Select
                  className="w-full flex-wrap text-[13px]"
                  name={"UserID"}
                  value={itemUserID}
                  onChange={handleSelectUserID}
                  showSearch
                  optionFilterProp="children"
                >
                  {user.map(({ label }, index) => {
                    return (
                      <Select.Option value={index} key={label}>
                        {label}
                      </Select.Option>
                    );
                  })}
                </Select>
              </div>
            </InputContainer> */}
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Email" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Email"
                  name="Email"
                  value={item.Email}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Số điện thoại" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="PhoneNumber"
                  name="PhoneNumber"
                  value={item.PhoneNumber}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Vai trò" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  value={item.Position}
                  name={"Position"}
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLPosition}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Chi, đảng bộ" />
              </div>
              <div className="w-3/4">
                {/* <Input
                  readOnly
                  id="OrganizationCode"
                  name="OrganizationCode"
                  value={item.OrganizationCode}
                /> */}
                <SelectList
                  value={item.OrganizationCode}
                  name={"OrganizationCode"}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLOra}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Cấp bậc, chức vụ" />
              </div>
              <div className="w-3/4">
                {/* <Input
                  readOnly
                  id="OrganizationLevel"
                  name="OrganizationLevel"
                  value={item.OrganizationLevel}
                /> */}
                
                <SelectList
                  value={item.OrganizationLevel}
                  name={"OrganizationLevel"}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLOraLevel}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Số ghế ngồi" required />
              </div>
              <div className="w-3/4 border-[#d6d6d6]">
                {/* <Input type='button' id='LocationCode' name='LocationCode' value={item.LocationCode} onChange={handleChange} /> */}
                <Modal>
                  <Modal.Open
                    className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                    title={"Chọn chỗ ngồi"}
                    opens="update-purchase-order-header-002"
                  ></Modal.Open>
                  <Modal.Body
                    name="update-purchase-order-header-002"
                    title="Chọn chỗ ngồi"
                    width="w-full"
                    titleBtn="Xác nhận"
                    typeBtn="success"
                    handleSubmit={async () => {
                      return { status: "success" };
                    }}
                  >
                    <div className="mx-auto">
                      <Annotation />
                      <hr class="w-48 my-2 md:my-4 h-1 mx-auto bg-gray-100 border-0 rounded dark:bg-gray-700"></hr>
                      <DepartmentStructureLine
                        departmentStructureCode={AccessData.IsDBNULL(
                          DSCode[0]?.value,
                          "DS3"
                        )}
                        idsql={idsql}
                        pwsql={pwsql}
                        userID={userID}
                        setLoading={setIsLoading}
                        setNotic={setNotic}
                      >
                        <SeatListContainer
                          listDMeetingLine={listDMeetingLine}
                          setItem={setItem}
                          LocationCode={item.LocationCode}
                          seatCode={itemSelect.LocationCode}
                          type={1}
                        />
                      </DepartmentStructureLine>
                    </div>
                  </Modal.Body>
                </Modal>
              </div>
            </InputContainer>            
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="QR Code" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  readOnly
                  id="QRCode"
                  name="QRCode"
                  value={`***********************`}
                  //onChange={handleChange}
                />
              </div>
            </InputContainer>
            {/* <InputContainer><div className='w-1/4 pl-2'><Label name='Đã điểm danh' /></div><div className='w-3/4 border-[#d6d6d6] border-b-[1px]'>
              <Checkbox
                              value={item.CheckedIn}
                              onChange={() => handleCheckbox("CheckedIn")}
                            />
              </div></InputContainer> */}
            {/* <InputContainer><div className='w-1/4 pl-2'><Label name='Ngày cập nhật' /></div><div className='w-3/4 border-[#d6d6d6] border-b-[1px]'><Input type='date' id='LastDateModified' name='LastDateModified' value={item.LastDateModified} onChange={handleChange} /></div></InputContainer>
            <InputContainer><div className='w-1/4 pl-2'><Label name='Người cập nhật' /></div><div className='w-3/4 border-[#d6d6d6] border-b-[1px]'><Input id='LastUserModified' name='LastUserModified' value={item.LastUserModified} onChange={handleChange} /></div></InputContainer>
            <InputContainer><div className='w-1/4 pl-2'><Label name='Người tạo' /></div><div className='w-3/4 border-[#d6d6d6] border-b-[1px]'><Input id='LoginID' name='LoginID' value={item.LoginID} onChange={handleChange} /></div></InputContainer> */}
          </div>
        </Modal.Body>
      </Modal>
      {isLoading && <Loading />}
    </>
  );
}
export function DeleteDMeetingLine({
  itemSelect,
  idsql,
  pwsql,
  GetListItem,
  ResetValueColumn,
  Page,
  setNotic,
  setChangeListUser,
  ChangeDMeetingSelect
}) {
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    setIsLoading(true);
    setChangeListUser(false);
    let strSql = `DELETE FROM [DMeetingLine] WHERE [RowID] = ${AccessData.IsDBNULL(itemSelect.RowID, 0)};
    ${parseInt(itemSelect.Position) === 1? await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, "DMeeting", "[HostCode]='' ", "[Code]=N'" + AccessData.IsDBNULL(itemSelect.Code, "") + "';") :``}
    `;
    //console.log(itemSelect);
    let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
    if (pC.value[0].toString() === "success") {
      ResetValueColumn();
      await GetListItem(Page);
      await ChangeDMeetingSelect();
      setNotic({
        result: "success",
        message: `Bạn đã xóa người tham dự ${itemSelect.UserID}`,
      });
      setIsLoading(false);
      setChangeListUser(true);
      return { status: "success" };
    } else {
      setNotic({
        result: "error",
        message: `Lỗi không thể xóa ${pC.value[0]}`,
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
          opens="delete-dmeeting-line"
        />
        <Modal.Body
          name="delete-dmeeting-line"
          title="Xóa người tham dự"
          typeWModal="w"
          closeBtn="d"
          titleBtn="Yes"
          typeBtn="warning"
          handleSubmit={handleSubmit}
        >
          <span className="leading-relaxed">
            Bạn chắc chắn muốn xóa người tham dự {itemSelect.UserID} không???
          </span>
        </Modal.Body>
      </Modal>
      {isLoading && <Loading />}
    </>
  );
}
export function ReadRowDMeetingLine({ itemSelect }) {
  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-[#0F3ED5]"
          title={<BsInfo size={20} color="#fff" />}
          opens="read-row-dmeeting-line"
        ></Modal.Open>
        <Modal.Body
          name="read-row-dmeeting-line"
          title="Chi tiết dữ liệu"
          closeBtn
          // titleBtn="Chỉnh sửa"
          // typeBtn="update"
          // handleSubmit={handleSubmit}
          // handleClear={handleClear}
        >
          <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã cuộc họp, hội nghị" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input id="Code" name="Code" value={itemSelect.Code} readOnly />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="UserID người tham dự" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="UserID"
                  name="UserID"
                  value={itemSelect.UserID}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Email" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Email"
                  name="Email"
                  value={itemSelect.Email}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Số điện thoại" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="PhoneNumber"
                  name="PhoneNumber"
                  value={itemSelect.PhoneNumber}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Vai trò" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Position"
                  name="Position"
                  value={itemSelect.DescriptionP}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Chuỗi thông tin QR Code" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="QRCode"
                  name="QRCode"
                  value={`***********************`}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã chi| đảng bộ" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="OrganizationCode"
                  name="OrganizationCode"
                  value={itemSelect.OrganizationName? itemSelect.OrganizationName : ""}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Cấp bậc| chức vụ" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="OrganizationLevel"
                  name="OrganizationLevel"
                  value={itemSelect.DescriptionOL}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Số ghế ngồi" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="LocationCode"
                  name="LocationCode"
                  value={itemSelect.Seat}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Đã điểm danh" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Checkbox
                  value={itemSelect.CheckedIn}
                  // onChange={() => handleCheckbox("Blocked")}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Ngày điểm danh" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="LocationCode"
                  name="LocationCode"
                  value={
                    itemSelect.CheckedInDate
                      ? moment(itemSelect.CheckedInDate).format(
                          "DD-MM-yyyy HH:mm:ss"
                        )
                      : ""
                  }
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Ngày cập nhật" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="LastDateModified"
                  name="LastDateModified"
                  value={moment(itemSelect.LastDateModified).format(
                    "DD-MM-yyyy HH:mm:ss"
                  )}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Người cập nhật" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="LastUserModified"
                  name="LastUserModified"
                  value={itemSelect.LastUserModified}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Người tạo" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="LoginID"
                  name="LoginID"
                  value={itemSelect.LoginID}
                  readOnly
                />
              </div>
            </InputContainer>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
}
export default AddDMeetingLine;
