import { useEffect, useState } from "react";
import moment from "moment";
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
  ModalImage,
} from "../../Common";

import { IoIosTrash } from "react-icons/io";
// import { TabDetail } from "../../Container/TabView";
import {
  strSQLDMeetType,
  strSQLHostCode,
  strSQLLocation,
  //strSQLStatus,
} from "../../../SQLQueries/DMeetingQueries";
import { MdOutlineCheckBox, MdOutlineCheckBoxOutlineBlank } from "react-icons/md";
import { IoQrCodeSharp } from "react-icons/io5";
// import { Cell } from "../../Common/Table";

const formatDate = "yyyy-MM-DD HH:mm";


const columnTable = [
  "[Code]",
  "[Name]",
  "[HostCode]",
  "[TurnNumber]",
  "[StartingDate]",
  "[EndingDate]",
  "[LocationCode]",
  "[Type]",
  "[Ref]",
  "[FinishDate]",
  "[QRCode]",
  "[Blocked]",
  "[Status]",
  "[LastDateModified]",
  "[LastUserModified]",
  "[LoginID]",
];

function AddDMeeting({
  idsql,
  pwsql,
  ResetValueColumn,
  GetListDef,
  PageF,
  userID,
}) {
  const initDMeeting = {
    Code: "",
    Name: "",
    HostCode: "",
    TurnNumber: 1,
    StartingDate: moment(new Date()).format(formatDate),
    EndingDate: moment(new Date()).format(formatDate),
    LocationCode: "",
    Type: 0,
    Ref: 1,
    FinishDate: moment(new Date()).format(formatDate),
    QRCode: "",
    Blocked: 0,
    Status: 0,
    LastDateModified: moment(new Date()).format(formatDate),
    LastUserModified: "",
    LoginID: "",
    RowID: 0,
  };
  const data = Object.keys(initDMeeting);
  const listTypeOf = [
    "" + typeof initDMeeting.Code,
    "" + typeof initDMeeting.Name,
    "" + typeof initDMeeting.HostCode,
    "" + typeof initDMeeting.TurnNumber,
    "" + typeof initDMeeting.StartingDate,
    "" + typeof initDMeeting.EndingDate,
    "" + typeof initDMeeting.LocationCode,
    "" + typeof initDMeeting.Type,
    "" + typeof initDMeeting.Ref,
    "" + typeof initDMeeting.FinishDate,
    "" + typeof initDMeeting.QRCode,
    "" + typeof initDMeeting.Blocked,
    "" + typeof initDMeeting.Status,
    "" + typeof initDMeeting.LastDateModified,
    "" + typeof initDMeeting.LastUserModified,
    "" + typeof initDMeeting.LoginID,
  ];
  const columnTableNoBracket = [
    "Code",
    "Name",
    "HostCode",
    "TurnNumber",
    "StartingDate",
    "EndingDate",
    "LocationCode",
    "Type",
    "Ref",
    "FinishDate",
    "QRCode",
    "Blocked",
    "Status",
    "LastDateModified",
    "LastUserModified",
    "LoginID",
  ];
  const [item, setItem] = useState(initDMeeting);

  const [isLoading, setIsLoading] = useState(false);
  const [notic, setNotic] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "StartingDate" || name === "EndingDate") {
      setItem((pre) => ({
        ...pre,
        ["LocationCode"]: "",
        [name]: value,
      }));
    } else {
      setItem((pre) => ({
        ...pre,
        [name]: value,
      }));
    }

    //const { name, value } = e.target;
    // setItem((pre) => ({
    //   ...pre,
    //   [name]: value,
    // }));
  };

  const handleSelect = (name, value) => {
    setItem((pre) => ({
      ...pre,
      [name]: value,
    }));
  };
  const handleCheckbox = (name) => {
    setItem((pre) => ({
      ...pre,
      [name]: pre[name] === 1 ? 0 : 1,
    }));
  };
  //   const handleSelectNo = (value) => {
  //     setItemNoSeries(value);
  //     setItem((pre) => ({
  //       ...pre,
  //       No: NoSeries[value].Code,
  //       LocationCode: NoSeries[value].LocationCode,
  //       ResponsibilityCenter: NoSeries[value].ResponsibilityCenter,
  //       SourceCode: NoSeries[value].SourceCode,
  //     }));
  //   };

  // const handleSelectSelltoCustomerNo = (value) => {
  //   // setItemNoSeries(value);
  //   const customer = listSelltoCustomer[value];
  //   setItemCustomer(value);
  //   setItem((pre) => ({
  //     ...pre,
  //     SelltoCustomerNo: customer.Code,
  //     SelltoCustomerName: customer.Description,
  //     ShiptoAddress: customer.Address,
  //     BilltoCustomerNo: customer.Code,
  //     CurrencyCode: customer.CurrencyCode,
  //   }));
  // };
  const handleClear = () => {
    setItem(initDMeeting);
  };
  const handleSubmit = async () => {
    setIsLoading(true);
    //validate
    if (!item.Name.trim()) {
      setIsLoading(false);
      setNotic({
        result: "error",
        message: "Bạn chưa nhập tên!!!",
      });
      return;
    } else if (item.Name.trim().length > 150) {
      setIsLoading(false);
      setNotic({
        result: "error",
        message: "Tên cuộc họp chỉ được nhập tối đa 150 kí tự!!!",
      });
      return;
    } else if (item.TurnNumber < 1) {
      setIsLoading(false);
      setNotic({
        result: "error",
        message: "Giá trị số phiên họp phải lớn hơn 0!!!",
      });
      return;
    } else if (item.EndingDate < item.StartingDate || item.StartingDate < moment(new Date()).format(formatDate)) {
      setIsLoading(false);
      setNotic({
        result: "error",
        message: "Ngày bắt đầu không được ở quá khứ và ngày kết thúc phải lớn hơn ngày bắt đầu!!!",
      });
      return;
    } else if (!item.LocationCode) {
      setIsLoading(false);
      setNotic({
        result: "error",
        message: "Bạn chưa chọn địa điểm cuộc họp!!!",
      });
      return;

    } else {
      item.LoginID = userID;
      item.LastUserModified = userID;
      item.LastDateModified = moment(new Date()).format(formatDate);
      const no = await AccessData.GenerateOrderNo(
        idsql,
        pwsql,
        "DMeeting",
        ` and [Open] = 0`
      );
      setIsLoading(false);
      let sqlInsert = await AccessData.SQLInsert(
        "DMeeting",
        columnTable,
        columnTableNoBracket,
        item,
        data,
        listTypeOf,
        idsql,
        pwsql
      );
      sqlInsert = sqlInsert.replaceAll("_0Status0_", 0);
      sqlInsert = sqlInsert.replaceAll("_0Code0_", no);

      let pC = await AccessData.SetDatabase(idsql, pwsql, sqlInsert);
      if (pC.value[0].toString() === "success") {

        await GetListDef(PageF);
        ResetValueColumn();
        setNotic({
          result: "success",
          message: `Bạn đã thêm mới cuộc họp ${no} thành công!!!`,
        });
        handleClear();
        setIsLoading(false);
        return { status: "success" };
      } else {
        setNotic({
          result: "error",
          message: `Lỗi không thể thêm mới??? ${pC.value[0].toString()}`,
        });
        setIsLoading(false);
      }
    }
  };

  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-[#02c41c] hover:bg-green-600"
          title={<FaPlus size={18} color="#fff" title="Thêm mới dữ liệu" />}
          opens="add-purchase-order-header-002"
        ></Modal.Open>
        <Modal.Body
          name="add-purchase-order-header-002"
          title="Thêm mới dữ liệu"
          closeBtn
          titleBtn="Thêm mới"
          typeBtn="success"
          handleSubmit={handleSubmit}
          handleClear={handleClear}
        >
          <div className="flex flex-row flex-wrap items-center justify-start w-[800px] max-[799px]:w-full px-1">
            <InputContainer>
              <div className="w-1/4">
                <Label required name="Tên" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Name"
                  name="Name"
                  value={item.Name}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            {/* <InputContainer>
              <div className="w-1/4">
                <Label name="Người chủ trì" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  value={item.HostCode}
                  name={"HostCode"}
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLHostCode}
                  showSearch
                  optionFilterProp="children"
                />
              </div>
            </InputContainer> */}
            <InputContainer>
              <div className="w-1/4">
                <Label name="Số phiên họp" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  type="number"
                  id="TurnNumber"
                  name="TurnNumber"
                  value={item.TurnNumber}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4">
                <Label name="Ngày bắt đầu" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  type="datetime-local"
                  id="StartingDate"
                  name="StartingDate"
                  value={moment(item.StartingDate).format(formatDate)}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4">
                <Label name="Ngày kết thúc" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  type="datetime-local"
                  id="EndingDate"
                  name="EndingDate"
                  value={moment(item.EndingDate).format(formatDate)}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4">
                <Label
                  className={"text-wrap"}
                  required
                  name="Địa điểm"
                />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  value={item.LocationCode}
                  name={"LocationCode"}
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  trigger={item.StartingDate + "," + item.EndingDate}
                  strSQL={strSQLLocation(
                    moment(item.EndingDate).format("yyyy-MM-DD HH:mm"),
                    moment(item.StartingDate).format("yyyy-MM-DD HH:mm")
                  )}
                  disabled={
                    ((moment(item.StartingDate).format("yyyy-MM-DD HH:mm") <=
                      moment(item.EndingDate).format("yyyy-MM-DD HH:mm")) && moment(item.StartingDate).format("yyyy-MM-DD HH:mm") >= moment(new Date()).format("yyyy-MM-DD HH:mm"))
                      ? false
                      : true
                  }
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4">
                <Label name="Phân loại" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  value={item.Type}
                  name={"Type"}
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLDMeetType}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4">
                <Label name="Chỉ định NTD" />
              </div>
              <div className="w-3/4">
                <Checkbox
                  value={item.Ref}
                  onChange={() => handleCheckbox("Ref")}
                />
              </div>
            </InputContainer>
            {/* <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Thời hạn hiển thị" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  type="datetime-local"
                  id="FinishDate"
                  name="FinishDate"
                  value={moment(item.FinishDate).format(formatDate)}
                  onChange={handleChange}
                />
              </div>
            </InputContainer> */}
            <InputContainer>
              <div className="w-1/4">
                <Label
                  name="QR Code"
                />
              </div>
              <div className="w-3/4">
                <Input
                  id="QRCode"
                  name="QRCode"
                  value={item.QRCode}
                  onChange={handleChange}
                  readOnly
                />
              </div>
            </InputContainer>
            {/* <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Đã khóa" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Checkbox
                  value={item.Blocked}
                  onChange={() => handleCheckbox("Blocked")}
                />
              </div>
            </InputContainer> */}
            {/* <InputContainer><div className='w-1/4 pl-2'><Label name='Trạng thái' /></div><div className='w-3/4 border-[#d6d6d6] border-b-[1px]'>
            <SelectList
                              value={item.Status}
                              name={"Status"}
                              onChange={handleSelect}
                              loading={setIsLoading}
                              idsql={idsql}
                              pwsql={pwsql}
                              strSQL={strSQLStatus}
                            />
                </div></InputContainer> */}
            {/* <InputContainer><div className='w-1/4 pl-2'><Label name='Ngày cập nhật' /></div><div className='w-3/4 border-[#d6d6d6] border-b-[1px]'><Input type='datetime-local' id='LastDateModified' name='LastDateModified' value={moment(item.LastDateModified).format(formatDate)} onChange={handleChange} /></div></InputContainer>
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
export function UpdateDMeeting({
  idsql,
  pwsql,
  ResetValueColumn,
  GetListDef,
  PageF,
  itemSelect,
  setNotic,
  userID,
}) {
  const [item, setItem] = useState(itemSelect);
  const initDMeeting = {
    Code: "",
    Name: "",
    HostCode: "",
    TurnNumber: 1,
    StartingDate: moment(new Date()).format(formatDate),
    EndingDate: moment(new Date()).format(formatDate),
    LocationCode: "",
    Type: 0,
    Ref: 1,
    FinishDate: moment(new Date()).format(formatDate),
    QRCode: "",
    Blocked: 0,
    Status: 0,
    LastDateModified: moment(new Date()).format(formatDate),
    LastUserModified: "",
    LoginID: "",
    RowID: 0,
  };
  const data = Object.keys(initDMeeting);
  const listTypeOf = [
    "" + typeof initDMeeting.Code,
    "" + typeof initDMeeting.Name,
    "" + typeof initDMeeting.HostCode,
    "" + typeof initDMeeting.TurnNumber,
    "" + typeof initDMeeting.StartingDate,
    "" + typeof initDMeeting.EndingDate,
    "" + typeof initDMeeting.LocationCode,
    "" + typeof initDMeeting.Type,
    "" + typeof initDMeeting.Ref,
    "" + typeof initDMeeting.FinishDate,
    "" + typeof initDMeeting.QRCode,
    "" + typeof initDMeeting.Blocked,
    "" + typeof initDMeeting.Status,
    "" + typeof initDMeeting.LastDateModified,
    "" + typeof initDMeeting.LastUserModified,
    "" + typeof initDMeeting.LoginID,
  ];
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "StartingDate" || name === "EndingDate") {
      setItem((pre) => ({
        ...pre,
        ["LocationCode"]: "",
        [name]: value,
      }));
    } else {
      setItem((pre) => ({
        ...pre,
        [name]: value,
      }));
    }

    //const { name, value } = e.target;
    // setItem((pre) => ({
    //   ...pre,
    //   [name]: value,
    // }));
  };

  const handleSelect = (name, value) => {
    setItem((pre) => ({
      ...pre,
      [name]: value,
    }));
  };
  const handleCheckbox = (name) => {
    setItem((pre) => ({
      ...pre,
      [name]: pre[name] === 1 ? 0 : 1,
    }));
  };

  const handleClear = () => {
    setItem(itemSelect);
  };
  const handleSubmit = async () => {
    setIsLoading(true);
    if (!item.Name.trim()) {
      setIsLoading(false);
      setNotic({
        result: "error",
        message: "Bạn chưa nhập tên!!!",
      });
      return;
    } else if (item.Name.trim().length > 150) {
      setIsLoading(false);
      setNotic({
        result: "error",
        message: "Tên cuộc họp chỉ được nhập tối đa 150 kí tự!!!",
      });
      return;
    } else if (item.TurnNumber < 1) {
      setIsLoading(false);
      setNotic({
        result: "error",
        message: "Giá trị số phiên họp phải lớn hơn 0!!!",
      });
      return;
    } else if (item.EndingDate < item.StartingDate || item.StartingDate < moment(new Date()).format(formatDate)) {
      setIsLoading(false);
      setNotic({
        result: "error",
        message: "Ngày bắt đầu không được ở quá khứ và ngày kết thúc phải lớn hơn ngày bắt đầu!!!",
      });
      return;
    } else if (!item.LocationCode) {
      setIsLoading(false);
      setNotic({
        result: "error",
        message: "Bạn chưa chọn địa điểm cuộc họp!!!",
      });
      return;
    } else {
      //item.LoginID = userID;
      item.LastUserModified = userID;
      item.LastDateModified = moment(new Date()).format(formatDate);
      let sqlUpdate = await AccessData.sqlUpdate(
        "[DMeeting]",
        columnTable,
        item,
        data,
        listTypeOf
      );

      let sqlUpdateLocationCode = "";
      if (item.LocationCode !== itemSelect.LocationCode) {
        sqlUpdateLocationCode = `update [DMeetingLine] 
          set [LocationCode] = '' 
          where [Code] = N'${itemSelect.Code}'`;
      }
      sqlUpdate += ";" + sqlUpdateLocationCode;
      let pC = await AccessData.SetDatabase(idsql, pwsql, sqlUpdate);
      if (pC.value[0].toString() === "success") {
        setNotic({
          result: "success",
          message: `Bạn đã cập nhật ${item.Code} - ${item.Name} thành công!!!`,
        });
        await GetListDef(PageF);
        ResetValueColumn();
        handleClear();
        return { status: 'success' }
      } else {
        console.log(pC.value[0].toString());
        setNotic({
          result: "error",
          message: `Lỗi không thể cập nhật??? ${pC.value[0]}`,
        });
      }
    }

    setIsLoading(false);
  };
  useEffect(() => {
    setItem(itemSelect)
  }, [itemSelect?.RowID])
  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-orange-300 hover:bg-orange-400"
          title={<RiEdit2Line size={18} color="#fff" title="Chỉnh sửa" />}
          opens="update-purchase-order-header-002"
        ></Modal.Open>
        <Modal.Body
          name="update-purchase-order-header-002"
          title="Chỉnh sửa dữ liệu"
          closeBtn
          titleBtn="Chỉnh sửa"
          typeBtn="update"
          handleSubmit={handleSubmit}
          handleClear={handleClear}
        >
          <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tên" required />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Name"
                  name="Name"
                  value={item.Name}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            {/* <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Người chủ trì" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  value={item.HostCode}
                  name={"HostCode"}
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLHostCode}
                  showSearch
                  optionFilterProp="children"
                />
              </div>
            </InputContainer> */}
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Số phiên họp" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  type="number"
                  id="TurnNumber"
                  name="TurnNumber"
                  value={item.TurnNumber}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Ngày bắt đầu" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  type="datetime-local"
                  id="StartingDate"
                  name="StartingDate"
                  value={moment(item.StartingDate).format(formatDate)}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Ngày kết thúc" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  type="datetime-local"
                  id="EndingDate"
                  name="EndingDate"
                  value={moment(item.EndingDate).format(formatDate)}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label
                  required
                  className="text-wrap"
                  name="Địa điểm"
                />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  value={item.LocationCode}
                  name={"LocationCode"}
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  trigger={item.StartingDate + "," + item.EndingDate}
                  strSQL={strSQLLocation(
                    moment(item.EndingDate).format("yyyy-MM-DD HH:mm"),
                    moment(item.StartingDate).format("yyyy-MM-DD HH:mm"),
                    item.Code
                  )}
                  disabled={
                    moment(item.StartingDate).format("yyyy-MM-DD HH:mm") <=
                      moment(item.EndingDate).format("yyyy-MM-DD HH:mm")
                      ? false
                      : true
                  }
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Phân loại" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  value={item.Type}
                  name={"Type"}
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLDMeetType}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Chỉ định NTD" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Checkbox
                  value={item.Ref}
                  onChange={() => handleCheckbox("Ref")}
                />
              </div>
            </InputContainer>
            {/* <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Thời hạn hiển thị" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  type="datetime-local"
                  id="FinishDate"
                  name="FinishDate"
                  value={moment(item.FinishDate).format(formatDate)}
                  onChange={handleChange}
                />
              </div>
            </InputContainer> */}
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label className={"text-wrap"} name="QR Code" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="QRCode"
                  name="QRCode"
                  value={item.QRCode}
                  onChange={handleChange}
                  readOnly
                />
              </div>
            </InputContainer>
            {/* <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Đã khóa" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Checkbox
                  value={item.Blocked}
                  onChange={() => handleCheckbox("Blocked")}
                />
              </div>
            </InputContainer> */}
            {/* <InputContainer><div className='w-1/4 pl-2'><Label name='Trạng thái' /></div><div className='w-3/4 border-[#d6d6d6] border-b-[1px]'>
            <SelectList
                              value={item.Status}
                              name={"Status"}
                              onChange={handleSelect}
                              loading={setIsLoading}
                              idsql={idsql}
                              pwsql={pwsql}
                              strSQL={strSQLStatus}
                            />
                </div></InputContainer> */}
            {/* <InputContainer><div className='w-1/4 pl-2'><Label name='Ngày cập nhật' /></div><div className='w-3/4 border-[#d6d6d6] border-b-[1px]'><Input type='datetime-local' id='LastDateModified' name='LastDateModified' value={moment(item.LastDateModified).format(formatDate)} onChange={handleChange} /></div></InputContainer>
            <InputContainer><div className='w-1/4 pl-2'><Label name='Người cập nhật' /></div><div className='w-3/4 border-[#d6d6d6] border-b-[1px]'><Input id='LastUserModified' name='LastUserModified' value={item.LastUserModified} onChange={handleChange} /></div></InputContainer>
            <InputContainer><div className='w-1/4 pl-2'><Label name='Người tạo' /></div><div className='w-3/4 border-[#d6d6d6] border-b-[1px]'><Input id='LoginID' name='LoginID' value={item.LoginID} onChange={handleChange} /></div></InputContainer> */}
          </div>
        </Modal.Body>
      </Modal>
      {isLoading && <Loading />}
    </>
  );
}
export function DeleteDMeeting({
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
    let strSql = `DELETE FROM [DMeeting] WHERE [RowID] = ${AccessData.IsDBNULL(itemSelect.RowID, 0)};`;
    let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
    if (pC.value[0].toString() === "success") {
      ResetValueColumn();
      await GetListDef(PageF);
      setNotic({
        result: "success",
        message: `Bạn đã xóa cuộc họp số ${itemSelect.Code}`,
      });
      setIsLoading(false);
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
          opens="delete-purchase-order-header"
        />
        <Modal.Body
          name="delete-purchase-order-header"
          title="Xóa cuộc họp"
          typeWModal="w"
          closeBtn="d"
          titleBtn="Yes"
          typeBtn="warning"
          handleSubmit={handleSubmit}
        >
          <span className="leading-relaxed">
            Bạn chắc chắn muốn xóa cuộc họp số {itemSelect.Code} không???
          </span>
        </Modal.Body>
      </Modal>
      {isLoading && <Loading />}
    </>
  );
}
export function ReadRowDMeeting(props) {
  const [openImage, setOpenImage] = useState(null);
  //console.log("ReadRowDMeeting",props.itemSelect)

  return (
    <>
      {/* <InputContainer type='detail'><div className='w-2/6 pl-2 max-[500px]:w-full max-[500px]:pl-0'><Label name='Mã' /></div><div className='w-4/6 max-[500px]:w-full border-[#d6d6d6] border-b-[1px] bg-white'><Label  className='font-bold text-[#fc0b03]' name={itemSelect.Code} /></div></InputContainer> */}
      {/* <InputContainer type="">
        <div className="w-full border-[#d6d6d6] border-b-[1px] bg-white pt-2">
          <Label
            className="font-medium text-sm"
            name={"[#" + props.itemSelect.Code + "] " + props.itemSelect.Name}
          />
        </div>
      </InputContainer> */}
      <div className="flex flex-row flex-wrap w-1/4 max-[560px]:w-full max-[1120px]:w-1/3 max-[860px]:w-1/2 py-1">
        <div className="w-2/6 pl-2 max-[500px]:w-full max-[500px]:pl-0">
          <Label name="Người chủ trì" />
        </div>
        <div className="w-4/6 max-[500px]:w-full border-[#d6d6d6] border-b-[1px] bg-white">
          <Label className="font-medium" name={AccessData.IsDBNULL(props.itemSelect.HostName,"") +" "+ AccessData.IsDBNULL(props.itemSelect.HostCode,"")} />
        </div>
      </div>
      <div className="flex flex-row flex-wrap w-1/4 max-[560px]:w-full max-[1120px]:w-1/3 max-[860px]:w-1/2 py-1">
        <div className="w-2/6 pl-2 max-[500px]:w-full max-[500px]:pl-0">
          <Label name="Số phiên họp" />
        </div>
        <div className="w-4/6 max-[500px]:w-full border-[#d6d6d6] border-b-[1px] bg-white">
          <Label className="font-medium" name={props.itemSelect.TurnNumber} />
        </div>
      </div>
      <div className="flex flex-row flex-wrap w-1/4 max-[560px]:w-full max-[1120px]:w-1/3 max-[860px]:w-1/2 py-1">
        <div className="w-2/6 pl-2 max-[500px]:w-full max-[500px]:pl-0">
          <Label name="Ngày bắt đầu" />
        </div>
        <div className="w-4/6 max-[500px]:w-full border-[#d6d6d6] border-b-[1px] bg-white">
          <Label
            className="font-medium"
            name={moment(props.itemSelect.StartingDate).format(formatDate)}
          />
        </div>
      </div>
      <div className="flex flex-row flex-wrap w-1/4 max-[560px]:w-full max-[1120px]:w-1/3 max-[860px]:w-1/2 py-1">
        <div className="w-2/6 pl-2 max-[500px]:w-full max-[500px]:pl-0">
          <Label name="Ngày kết thúc" />
        </div>
        <div className="w-4/6 max-[500px]:w-full border-[#d6d6d6] border-b-[1px] bg-white">
          <Label
            className="font-medium"
            name={moment(props.itemSelect.EndingDate).format(formatDate)}
          />
        </div>
      </div>
      <div className="flex flex-row flex-wrap w-1/4 max-[560px]:w-full max-[1120px]:w-1/3 max-[860px]:w-1/2 py-1">
        <div className="w-2/6 pl-2 max-[500px]:w-full max-[500px]:pl-0">
          <Label name="Địa điểm" />
        </div>
        <div className="w-4/6 max-[500px]:w-full border-[#d6d6d6] border-b-[1px] bg-white">
          <Label className="font-medium" name={props.itemSelect.NameLocation} />
        </div>
      </div>
      <div className="flex flex-row flex-wrap w-1/4 max-[560px]:w-full max-[1120px]:w-1/3 max-[860px]:w-1/2 py-1">
        <div className="w-2/6 pl-2 max-[500px]:w-full max-[500px]:pl-0">
          <Label name="Phân loại" />
        </div>
        <div className="w-4/6 max-[500px]:w-full border-[#d6d6d6] border-b-[1px] bg-white">
          <Label className="font-medium" name={props.itemSelect.DescriptionT} />
        </div>
      </div>
      <div className="flex flex-row flex-wrap w-1/4 max-[560px]:w-full max-[1120px]:w-1/3 max-[860px]:w-1/2 py-1">
        <div className="w-2/6 pl-2 max-[500px]:w-full max-[500px]:pl-0">
          <Label name="Chỉ định NTD" />
        </div>
        <div className="w-4/6 max-[500px]:w-full border-[#d6d6d6] border-b-[1px] bg-white">
          {parseInt(props.itemSelect.Ref) === 1 ? (
            <MdOutlineCheckBox
              className=""
              size={18}
              color="#1c00d4"
            />
          ) : (
            <MdOutlineCheckBoxOutlineBlank
              className=""
              size={18}
              color="#1c00d4"
            />
          )}
        </div>
      </div>
      <div className="flex flex-row flex-wrap w-1/4 max-[560px]:w-full max-[1120px]:w-1/3 max-[860px]:w-1/2 py-1">
        <div className="w-2/6 pl-2 max-[500px]:w-full max-[500px]:pl-0">
          <Label name="Thời hạn hiển thị" />
        </div>
        <div className="w-4/6 max-[500px]:w-full border-[#d6d6d6] border-b-[1px] bg-white">
          <Label
            className="font-medium"
            name={moment(props.itemSelect.FinishDate).format(formatDate)}
          />
        </div>
      </div>
      <div className="flex flex-row flex-wrap w-1/4 max-[560px]:w-full max-[1120px]:w-1/3 max-[860px]:w-1/2 py-1">
        <div className="w-2/6 pl-2 max-[500px]:w-full max-[500px]:pl-0">
          <Label name="QR Code" />
        </div>
        <div className="w-4/6 max-[500px]:w-full border-[#d6d6d6] border-b-[1px] bg-white flex justify-items-center">
          {/* <Label className="font-medium" name={props.itemSelect.QRCode} /> */}
          <div className="cursor-pointer">
            {props.itemSelect.FileName ? <IoQrCodeSharp size={18} onClick={() => { setOpenImage(props.itemSelect.FileName); }} color="blue" /> : null}
          </div>

        </div>
      </div>
      <div className="flex flex-row flex-wrap w-1/4 max-[560px]:w-full max-[1120px]:w-1/3 max-[860px]:w-1/2 py-1">
        <div className="w-2/6 pl-2 max-[500px]:w-full max-[500px]:pl-0">
          <Label name="Đã khóa" />
        </div>
        <div className="w-4/6 max-[500px]:w-full border-[#d6d6d6] border-b-[1px] bg-white">
          {parseInt(props.itemSelect.Blocked) === 1 ? (
            <MdOutlineCheckBox
              className=""
              size={18}
              color="#1c00d4"
            />
          ) : (
            <MdOutlineCheckBoxOutlineBlank
              className=""
              size={18}
              color="#1c00d4"
            />
          )}
        </div>
      </div>
      <div className="flex flex-row flex-wrap w-1/4 max-[560px]:w-full max-[1120px]:w-1/3 max-[860px]:w-1/2 py-1">
        <div className="w-2/6 pl-2 max-[500px]:w-full max-[500px]:pl-0">
          <Label name="Trạng thái" />
        </div>
        <div className="w-4/6 max-[500px]:w-full bg-white border-[#d6d6d6] border-b-[1px]">
          <Label className={`text-sm max-[500px]:text-xs font-medium rounded-sm self-center py-[2px]
            ${parseInt(props.itemSelect.Status) === 404 ? "BoxSt404" :
              (parseInt(props.itemSelect.Status) === 100 ? "BoxSt100" : ((parseInt(props.itemSelect.Status) === 2 ? "BoxSt2" : ((parseInt(props.itemSelect.Status) === 3 ? "BoxSt3" :
                  ((parseInt(props.itemSelect.Status) === 4 ? "BoxSt4" : (parseInt(props.itemSelect.Status) === 104 ? "BoxSt404" : (parseInt(props.itemSelect.Status) === 105 ? "BoxSt105" : ("text-black bg-white"))))))))))}
            `} name={props.itemSelect.DescriptionS} />
        </div>
      </div>
      <div className="flex flex-row flex-wrap w-1/4 max-[560px]:w-full max-[1120px]:w-1/3 max-[860px]:w-1/2 py-1">
        <div className="w-2/6 pl-2 max-[500px]:w-full max-[500px]:pl-0">
          <Label name="Ngày cập nhật" />
        </div>
        <div className="w-4/6 max-[500px]:w-full border-[#d6d6d6] border-b-[1px] bg-white">
          <Label
            className="font-medium"
            name={moment(props.itemSelect.LastDateModified).format(
              formatDate
            )}
          />
        </div>
      </div>
      <div className="flex flex-row flex-wrap w-1/4 max-[560px]:w-full max-[1120px]:w-1/3 max-[860px]:w-1/2 py-1">
        <div className="w-2/6 pl-2 max-[500px]:w-full max-[500px]:pl-0">
          <Label name="Người cập nhật" />
        </div>
        <div className="w-4/6 max-[500px]:w-full border-[#d6d6d6] border-b-[1px] bg-white">
          <Label className="font-medium" name={props.itemSelect.LastUserModified} />
        </div>
      </div>
      <div className="flex flex-row flex-wrap w-1/4 max-[560px]:w-full max-[1120px]:w-1/3 max-[860px]:w-1/2 py-1">
        <div className="w-2/6 pl-2 max-[500px]:w-full max-[500px]:pl-0">
          <Label name="Người tạo" />
        </div>
        <div className="w-4/6 max-[500px]:w-full border-[#d6d6d6] border-b-[1px] bg-white">
          <Label className="font-medium" name={props.itemSelect.LoginID} />
        </div>
      </div>
      {openImage ?
        <ModalImage
          close={setOpenImage}
          title={"[#" + props.itemSelect.Code + "] " + props.itemSelect.Name}
        >
          <div
            className={`w-auto h-auto`}
          >
            {openImage ? <img src={`${props.URLQRCode}${openImage}.png`} alt={"QRCode"} className='w-auto h-auto mx-auto' /> : null}
            <div className='mt-10'>
              <div className="flex justify-between">
                <Label name={"Ngày bắt đầu:"}></Label>
                <Label className={'font-bold'} name={moment(props.itemSelect.StartingDate).format('DD-MM-YYYY HH:mm:ss')}></Label>
              </div>
              <div className="flex justify-between">
                <Label name={"Ngày kết thúc:"}></Label>
                <Label className={'font-bold'} name={moment(props.itemSelect.EndingDate).format('DD-MM-YYYY HH:mm:ss')}></Label>
              </div>
              <div className="flex justify-between">
                <Label name={"Người chủ trì:"}></Label>
                <Label className={'font-bold'} name={props.itemSelect.HostCode}></Label>
              </div>
              <div className="flex justify-between">
                <Label name={"Địa điểm cuộc họp:"}></Label>
                <Label className={'font-bold'} name={props.itemSelect.NameLocation}></Label>
              </div>

            </div>
          </div>

        </ModalImage> : null}
    </>
  );
}
export default AddDMeeting;
