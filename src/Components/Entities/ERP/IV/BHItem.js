import { useEffect, useState, } from "react";
import { debounce, parseInt } from "lodash";
import { GrClose } from "react-icons/gr";
import { IoIosTrash } from "react-icons/io";
import AccessData from "../../../../AccessData/AccessData";
import moment from "moment";
import {  Select } from "antd";
import {
  Checkbox,
  Input,
  Label,
  Loading,
  SelectList,
} from "../../../Common";
import InputContainer, {
  //InputContainerDetail,
} from "../../../Container/InputContainer";
import {
  strSQLClasses,
  strSQLInventoryPostingGroup,
  strSQLItemCategory,
  strSQLItemGroup1,
  strSQLItemGroup3,
  strSQLItemGroup4,
  strSQLItemGroup5,
  strSQLItemSubGroup1,
  strSQLManufacturer,
  strSQLNo,
  strSQLProductGroupCode,
  strSQLVATProductPostingGroup,
  strSQLVendor,
  strSQLCheckValueEntry,
} from "../../../../SQLQueries/BHItemQueries";
import GetDetailItem from "../../../Features/BHItemSub/GetDetailBHItem";
import Pagination from "../../../Views/Pagination/Pagination";
import TabContent from "../../../Views/TabContent/TabContent";
import HeaderPage from "../../../Views/Menu/HeaderPage";
import { useAppContext } from "../../../../Context/AppProvider";
import ItemUnitofMeasure from "../../../EntityDetails/ERP/IV/Item/ItemUnitofMeasure";
import SalesPrice from "../../../EntityDetails/ERP/IV/Item/SalesPrice";
import Button from "../../../Views/Button/Button";
import InputSearchList from "../../../Views/RowInput/InputSearchList";
import { TableAutomatic } from "../../../Common/TableAutomatic";
import { BsArrowClockwise, BsInfo, BsSearch } from "react-icons/bs";
import { FaPlus } from "react-icons/fa";
import { RiEdit2Line } from "react-icons/ri";
import { TfiFilter } from "react-icons/tfi";
export default function BHItem(props) {
  const codemenu = props.codemenu;
  const scrname = props.scrname;
  const [UserRoles] = useState(props.data.UserRoles);
  const [MenuRoles, setMenuRoles] = useState([]);
  const [idsql] = useState(props.data.tb[0].id);
  const [pwsql] = useState(props.data.tb[0].pw);
  const [PageRecord] = useState(props.data.tb[0].PageRecord);
  const [userID] = useState(props.data.tb[0].UserID);
  //const [UserRoles] = useState(props.data.UserRoles);
  // const [userPWD] = useState(props.data.tb[0].MasterTable9);
  // const [FolderUploaded] = useState(props.data.tb[0].FolderUploaded);
  // const [URLDownload] = useState(props.data.tb[0].URLDownload);
  // const [URLUploadFile] = useState(props.data.tb[0].PathFTPUpload);
  // const [PathFTPUpload] = useState(props.data.tb[0].PathFTPUpload);
  // const [URLUploadMultiFile] = useState(props.data.tb[0].URLUploadMultiFile);
  // const [ServiceRespCtrFilter] = useState(props.data.tb[0].PathFTPUpload);
  // const [DefaultTicket] = useState(props.data.tb[0].DefaultTicket);
  // const [TicketFileUpload] = useState(props.data.tb[0].TicketFileUpload);
  // const [Employee] = useState(props.data.tb[0].EmployeeNo);
  // const [srcOrder] = useState(props.data.tb[0].SourceCode);
  // const [resOrder] = useState(props.data.tb[0].ResponsibilityCenter);
  // const [userRole] = useState(props.data.tb[0].UserID+ "|" + props.data.tb[0].Role);
  // const [Adminstrator] = useState(props.data.tb[0].Adminstrator);
  // const [sessionlog] = useState(props.data.tb[0].sessionlog);
  // const [SRT] = useState(props.data.tb[0].SystemRequestTime);
  // const [SRL] = useState(props.data.tb[0].SystemRequestLogin);
  // const [URLAPI] = useState(AccessData.getURLAPI());
  // const [locationOrder] = useState(props.data.tb[0].LocationCode);
  //const [employeeName] = useState(props.data.tb[0].empName);
  // const [PathCopyFrom] = useState(props.data.tb[0].MobilePathCopyFrom);
  // const [PathCopyTo] = useState(props.data.tb[0].MobilePathCopyTo);
  // const [PathUpload] = useState(props.data.tb[0].MobilePathUpload);
  // const [PathExport] = useState(props.data.tb[0].MobilePathExport);
  const [Tabview, setTabview] = useState("g");
  const [showModal, setShowModal] = useState(false);
  const [typeModal, setTypeModal] = useState("");
  const [typeWModal, setTypeWModal] = useState("");
  const [titleModal, setTitleModal] = useState("");
  const [contentModal, setContentModal] = useState("");
  const { setNotic } = useAppContext();
  // //Data addnew
  // const [Open, setOpen] = useState("");
  // const [Open2, setOpen2] = useState("");
  const initBHItem = {
    No: "",
    Name: "",
    Description2: "",
    Durability: "",
    Description: "",
    ItemCategoryCode: "",
    Class: "",
    SubGroupCode: "",
    Type: 0,
    ProductGroupCode: "",
    ItemGroup1: "",
    ItemGroup3: "",
    ItemGroup4: "",
    ItemGroup7: "",
    ManufacturerCode: "",
    FManufactor: "",
    FManufactorName: "",
    VendorNo: "",
    FVendor: "",
    BaseUnitofMeasure: "",
    SalesUnitofMeasure: "",
    PurchUnitofMeasure: "",
    UnitCost: 0,
    UnitPrice: 0,
    UnitPrice1: 0,
    StandardCost: 0,
    DutyUnitConversion: 0,
    IngredientWeight: 0,
    UnitListPrice: 0,
    FlushingMethod: 0,
    ParValueofConv: 0,
    Profit: 0,
    ItemGroup5: "",
    VATProdPostingGroup: "",
    InventoryPostingGroup: "",
    OrderTrackingPolicy: 0,
    VisaIssuedNo: "",
    Name3: "",
    No3: "",
    Nonstock: 0,
    InventoryValueZero: 0,
    MinimumOrderQuantity: 0,
    Blocked: 0,
    No2: "",
    SymbolItem: "",
    PostingDate: moment(new Date()).format("yyyy-MM-DD"),
    Status: 0,
    LoginID: userID,
    SearchName: "",
    RowID: 0,
    LastDateModified:moment(new Date()).format("yyyy-MM-DD"),
    LastUserModified:userID,
    OnWeb:0,
  };
  const data = Object.keys(initBHItem);
  const [BHItem, setBHItem] = useState(initBHItem);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setBHItem((pre) => ({
      ...pre,
      [name]: value,
    }));
  };
  const handleChangeList = (name, value) => {
    setBHItem((pre) => ({
      ...pre,
      [name]: value,
    }));
  };
  const handleCheckbox = (name) => {
    setBHItem((pre) => ({
      ...pre,
      [name]: pre[name] === 1 ? 0 : 1,
    }));
  };
  
  const columnTable = [
    "[Name]",
    "[Description 2]",
    "[Durability]",
    "[Description]",
    "[Item Category Code]",
    "[Class]",
    "[Sub Group Code]",
    "[Type]",
    "[Product Group Code]",
    "[Item Group 1]",
    "[Item Group 3]",
    "[Item Group 4]",
    "[Item Group 7]",
    "[Manufacturer Code]",
    "[FManufactor]",
    "[FManufactorName]",
    "[Vendor No_]",
    "[FVendor]",
    "[Base Unit of Measure]",
    "[Sales Unit of Measure]",
    "[Purch_ Unit of Measure]",
    "[Unit Cost]",
    "[Unit Price]",
    "[Unit Price 1]",
    "[Standard Cost]",
    "[Duty Unit Conversion]",
    "[Ingredient Weight]",
    "[Unit List Price]",
    "[Flushing Method]",
    "[Par Value of Conv_]",
    "[Profit %]",
    "[Item Group 5]",
    "[VAT Prod_ Posting Group]",
    "[Inventory Posting Group]",
    "[Order Tracking Policy]",
    "[Visa Issued No_]",
    "[Name 3]",
    "[No_ 3]",
    "[Nonstock]",
    "[Inventory Value Zero]",
    "[Minimum Order Quantity]",
    "[Blocked]",
    "[No_ 2]",
    "[Symbol Item]",
    "[Search Name]",
    "[Last Date Modified]",
    "[Last User Modified]",
    "[OnWeb]"
  ];
  const listTypeOfBHItem = [
    "" + typeof initBHItem.No,
    "" + typeof initBHItem.Name,
    "" + typeof initBHItem.Description2,
    "" + typeof initBHItem.Durability,
    "" + typeof initBHItem.Description,
    "" + typeof initBHItem.ItemCategoryCode,
    "" + typeof initBHItem.Class,
    "" + typeof initBHItem.SubGroupCode,
    "" + typeof initBHItem.Type,
    "" + typeof initBHItem.ProductGroupCode,
    "" + typeof initBHItem.ItemGroup1,
    "" + typeof initBHItem.ItemGroup3,
    "" + typeof initBHItem.ItemGroup4,
    "" + typeof initBHItem.ItemGroup7,
    "" + typeof initBHItem.ManufacturerCode,
    "" + typeof initBHItem.FManufactor,
    "" + typeof initBHItem.FManufactorName,
    "" + typeof initBHItem.VendorNo,
    "" + typeof initBHItem.FVendor,
    "" + typeof initBHItem.BaseUnitofMeasure,
    "" + typeof initBHItem.SalesUnitofMeasure,
    "" + typeof initBHItem.PurchUnitofMeasure,
    "" + typeof initBHItem.UnitCost,
    "" + typeof initBHItem.UnitPrice,
    "" + typeof initBHItem.UnitPrice1,
    "" + typeof initBHItem.StandardCost,
    "" + typeof initBHItem.DutyUnitConversion,
    "" + typeof initBHItem.IngredientWeight,
    "" + typeof initBHItem.UnitListPrice,
    "" + typeof initBHItem.FlushingMethod,
    "" + typeof initBHItem.ParValueofConv,
    "" + typeof initBHItem.Profit,
    "" + typeof initBHItem.ItemGroup5,
    "" + typeof initBHItem.VATProdPostingGroup,
    "" + typeof initBHItem.InventoryPostingGroup,
    "" + typeof initBHItem.OrderTrackingPolicy,
    "" + typeof initBHItem.VisaIssuedNo,
    "" + typeof initBHItem.Name3,
    "" + typeof initBHItem.No3,
    "" + typeof initBHItem.Nonstock,
    "" + typeof initBHItem.InventoryValueZero,
    "" + typeof initBHItem.MinimumOrderQuantity,
    "" + typeof initBHItem.Blocked,
    "" + typeof initBHItem.No2,
    "" + typeof initBHItem.SymbolItem,
    "" + typeof initBHItem.PostingDate,
    "" + typeof initBHItem.Status,
    "" + typeof initBHItem.LoginID,
    "" + typeof initBHItem.SearchName,
    "" + typeof initBHItem.LastDateModified,
    "" + typeof initBHItem.LastUserModified,
    "" + typeof initBHItem.OnWeb
  ];
  const columnTableNoBracket = [
    "No_",
    "Name",
    "Description 2",
    "Durability",
    "Description",
    "Item Category Code",
    "Class",
    "Sub Group Code",
    "Type",
    "Product Group Code",
    "Item Group 1",
    "Item Group 3",
    "Item Group 4",
    "Item Group 7",
    "Manufacturer Code",
    "FManufactor",
    "FManufactorName",
    "Vendor No_",
    "FVendor",
    "Base Unit of Measure",
    "Sales Unit of Measure",
    "Purch_ Unit of Measure",
    "Unit Cost",
    "Unit Price",
    "Unit Price 1",
    "Standard Cost",
    "Duty Unit Conversion",
    "Ingredient Weight",
    "Unit List Price",
    "Flushing Method",
    "Par Value of Conv_",
    "Profit %",
    "Item Group 5",
    "VAT Prod_ Posting Group",
    "Inventory Posting Group",
    "Order Tracking Policy",
    "Visa Issued No_",
    "Name 3",
    "No_ 3",
    "Nonstock",
    "Inventory Value Zero",
    "Minimum Order Quantity",
    "Blocked",
    "No_ 2",
    "Symbol Item",
    "Posting Date",
    "Status",
    "Login ID",
    "Search Name",
    "Last Date Modified",
    "Last User Modified",
    "OnWeb"
  ];

  //Parameter

  //const [FFItemGroup1, setFFItemGroup1] = useState("");
  //const [ListFFItemGroup1, setListFFItemGroup1] = useState([]);

  const [FFTTHH, setFFTTHH] = useState("0");
  const [ListFFTTHH, setListFFTTHH] = useState([]);

  //Alert useState
  // const [strErr, setStrErr] = useState("");
  // const [strComp, setStrComp] = useState("");
  // const [mdAlert, setMdAlert] = useState(false);
  // const [hideCloseAlert, setHideCloseAlert] = useState(false);
  // const [titleAlert, setTitleAlert] = useState("");
  // const [desAlert, setDesAlert] = useState("");
  // const [typeAlert, setTypeAlert] = useState(0);
  // const [typeBGAlert, setTypeBGAlert] = useState(0);
  // const [mdAlertNotic, setMdAlertNotic] = useState(false);
  // const [hideCloseAlertNotic, setHideCloseAlertNotic] = useState(false);
  // const [titleAlertNotic, setTitleAlertNotic] = useState("");
  // const [desAlertNotic, setDesAlertNotic] = useState("");
  // const [typeAlertNotic, setTypeAlertNotic] = useState(0);

  //Other useState
  // const [SOLColumn, setSOLColumn] = useState([]);
  //const [srcOrder] = useState(props.data.srcOrder[0]);
  const [pageRow] = useState(1);
  //const [URLAPI] = useState(props.data.URLAPI[0]);
  // const [URLAPI] = useState(AccessData.getURLAPI());



  //Function Parameter
  // const getListFFItemGroup1 = async () => {
  //   setLoading(true);
  //   let strSQL = " ";
  //   strSQL +=
  //     " SELECT e.[Code], e.[Description] FROM [Item Group 1] e ORDER BY e.[Code] ";
  //   let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
  //   if (h) {
  //     let p = h.value[0];
  //     if (p) {
  //       const ListData = p.map((item) => ({
  //         label: item.Description,
  //         value: item.Code,
  //       }));
  //       setListFFItemGroup1(ListData);
  //     }
  //   }
  //   setLoading(false);
  // };
  const getListFFTTHH = async () => {
    setLoading(true);
    let strSQL = " ";
    strSQL +=
      " SELECT e.[Code], e.[Description] FROM [DataIntLookup] e where e.[Type] = 48 and e.[YourReference] = 'TTHH' ORDER BY e.[Code] ";
    let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
    if (h) {
      let p = h.value[0];
      if (p) {
        const ListData = p.map((item) => ({
          label: item.Code + "." + item.Description,
          value: item.Code,
        }));
        setListFFTTHH(ListData);
      }
    }
    setLoading(false);
  };
  const OpenModal = (type, title, content, typeW, item) => {
    setShowModal(true);
    setTypeModal(type);
    setTitleModal(title);
    setContentModal(content);
    setTypeWModal(typeW.toLowerCase());
    if (type === 1) {
      setBHItem(initBHItem);
      // setOpen(false);
      // setOpen2(false);
      (async () => { })();
    } else if (type === 2 || type === 22) {
      setBHItem(item);
      // setOpen(false);
      // setOpen2(false);
      (async () => { })();
    } else if (type === 500) {
      (async () => {
        //await getListFFItemGroup1();
        await getListFFTTHH();
      })();
    }
  };
  const CloseModal = () => {
    setShowModal(false);
    setTypeModal("");
    setTitleModal("");
    setContentModal("");
    setTypeWModal("");
  };
  const ReturnModal = () => {
    if (typeModal === 0) {
      return (
        <div className="modaldiv3">
          <div
            className={`headerModal0 ${typeWModal === "e"
                ? "bg-[#ff0000]"
                : typeWModal === "w"
                  ? "bg-[#fab237]"
                  : typeWModal === "s"
                    ? "bg-[#02ad24]"
                    : null
              }`}
          >
            <h3
              className={`text-lg font-bold ${typeWModal !== "" ? "text-[#fff]" : null
                }`}
            >
              {titleModal}
            </h3>
            <button className="btnCloseModal" onClick={() => CloseModal()}>
              {" "}
              <GrClose
                size={18}
                color={typeWModal !== "" ? "#fff" : "#787878"}
              />
            </button>
          </div>
          <div className="bodyModal0">
            <p className="leading-relaxed text-wrap">{contentModal}</p>
          </div>
          <div className="footerModal0">
            <button
              className="text-red-500 background-transparent font-bold uppercase px-6 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
              type="button"
              onClick={() => CloseModal()}
            >
              Close
            </button>
            {/* <button className="bg-emerald-500 text-white active:bg-emerald-600 font-bold uppercase text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => setShowModal(false)}>
                            Save Changes
                        </button> */}
          </div>
        </div>
      );
    } else if (typeModal === 1 || typeModal === 2 || typeModal === 22) {
      return (
        <div className="modaldiv3">
          <div
            className={`headerModal ${typeWModal === "e"
                ? "bg-[#ff0000]"
                : typeWModal === "w"
                  ? "bg-[#fab237]"
                  : typeWModal === "s"
                    ? "bg-[#02ad24]"
                    : null
              }`}
          >
            <h3
              className={`text-lg font-bold ${typeWModal !== "" ? "text-[#fff]" : null
                }`}
            >
              {titleModal}
            </h3>
            <button
              className="btnCloseModal"
              onClick={() => {
                CloseModal();
                ResetValueColumn();
              }}
            >
              <GrClose
                size={18}
                color={typeWModal !== "" ? "#fff" : "#787878"}
              />
            </button>
          </div>
          <div className="relative flex min-h-12 max-h-[calc(100vh-120px)] overflow-x-auto py-3 items-center justify-start w-[800px] max-[799px]:w-screen flex-wrap px-1">
            {typeModal === 1 && (
              <>
                <InputContainer>
                  <div className="w-1/4 pl-0">
                    <Label name="Nhóm kho" required={true} />
                  </div>
                  <div className="w-3/4 border-[#d6d6d6] border rounded-md">
                    <SelectList
                      name="ItemGroup1"
                      defaultValue={BHItem.ItemGroup1}
                      onChange={handleChangeList}
                      loading={setLoading}
                      idsql={idsql}
                      pwsql={pwsql}
                      strSQL={strSQLItemGroup1}
                    ></SelectList>
                  </div>
                </InputContainer>
                <InputContainer>
                  <div className="w-1/4 pl-0">
                    <Label name="Mã" required={true} />
                  </div>
                  <div className="w-3/4">
                    <SelectList
                      name="No"
                      defaultValue={BHItem.No}
                      onChange={handleChangeList}
                      loading={setLoading}
                      idsql={idsql}
                      pwsql={pwsql}
                      trigger={BHItem.ItemGroup1}
                      strSQL={strSQLNo(BHItem.ItemGroup1)}
                    ></SelectList>
                  </div>
                </InputContainer>
              </>
            )}
            <InputContainer>
              <div className="w-1/4 pl-0">
                <Label name="Tên" required={true} />
              </div>
              <div className="w-3/4 border-[#d6d6d6] border rounded-md">
                <Input
                  id="Name"
                  name="Name"
                  value={BHItem.Name}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 pl-0">
                <Label name="Hoạt chất" required={false} />
              </div>
              <div className="w-3/4 border-[#d6d6d6] border rounded-md">
                <Input
                  id="Description2"
                  name="Description2"
                  value={BHItem.Description2}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 pl-0">
                <Label name="Hàm lượng/Nồng độ" required={false} />
              </div>
              <div className="w-3/4 border-[#d6d6d6] border rounded-md">
                <Input
                  id="Durability"
                  name="Durability"
                  value={BHItem.Durability}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 pl-0">
                <Label name="Quy cách" required={false} />
              </div>
              <div className="w-3/4 border-[#d6d6d6] border rounded-md">
                <Input
                  id="Description"
                  name="Description"
                  value={BHItem.Description}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 pl-0">
                <Label name="Ngành hàng" required={true} />
              </div>
              <div className="w-3/4">
                <SelectList
                  id="ItemCategoryCode"
                  name="ItemCategoryCode"
                  defaultValue={BHItem.ItemCategoryCode}
                  onChange={handleChangeList}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLItemCategory}
                ></SelectList>
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 pl-0">
                <Label name="Nhóm dược lý" required={false} />
              </div>
              <div className="w-3/4 rounded-md">
                <SelectList
                  name="Class"
                  defaultValue={BHItem.Class}
                  onChange={handleChangeList}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLClasses}
                ></SelectList>
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 pl-0">
                <Label name="Nhóm KSĐB" required={false} />
              </div>
              <div className="w-3/4 rounded-md">
                <SelectList
                  name="SubGroupCode"
                  defaultValue={BHItem.SubGroupCode}
                  onChange={handleChangeList}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLItemSubGroup1}
                ></SelectList>
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 pl-0">
                <Label name="Thuốc kê đơn(Rx)" required={false} />
              </div>
              <div className="w-3/4 py-1 border-[#d6d6d6] border rounded-md">
                <Checkbox
                  value={BHItem.Type}
                  onChange={() => handleCheckbox("Type")}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 pl-0">
                <Label name="Dạng bào chế" required={false} />
              </div>
              <div className="w-3/4">
                <SelectList
                  name="ProductGroupCode"
                  defaultValue={BHItem.ProductGroupCode}
                  onChange={handleChangeList}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLProductGroupCode}
                ></SelectList>
              </div>
            </InputContainer><InputContainer>
              <div className="w-1/4 pl-0">
                <Label name="Nhóm VAT" required={true} />
              </div>
              <div className="w-3/4">
                <SelectList
                  name="VATProdPostingGroup"
                  defaultValue={BHItem.VATProdPostingGroup}
                  onChange={handleChangeList}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLVATProductPostingGroup}
                ></SelectList>
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 pl-0">
                <Label name="Nhóm định khoản" required={true} />
              </div>
              <div className="w-3/4">
                <SelectList
                  name="InventoryPostingGroup"
                  defaultValue={BHItem.InventoryPostingGroup}
                  onChange={handleChangeList}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLInventoryPostingGroup}
                ></SelectList>
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 pl-0">
                <Label name="Nhóm NCC" required={false} />
              </div>
              <div className="w-3/4 rounded-md">
                <SelectList
                  name="ItemGroup3"
                  defaultValue={BHItem.ItemGroup3}
                  onChange={handleChangeList}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLItemGroup3}
                ></SelectList>
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 pl-0">
                <Label name="Phân loại NCC" required={false} />
              </div>
              <div className="w-3/4 rounded-md">
                <SelectList
                  name="ItemGroup4"
                  defaultValue={BHItem.ItemGroup4}
                  onChange={handleChangeList}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLItemGroup4}
                ></SelectList>
              </div>
            </InputContainer>
            {/* <InputContainer>
              <div className="w-1/4 pl-0">
                <Label name="Nhóm HH Chính Sách" required={false} />
              </div>
              <div className="w-3/4 border-[#d6d6d6] border rounded-md">
                <SelectList
                  name="ItemGroup7"
                  defaultValue={BHItem.ItemGroup7}
                  onChange={handleChangeList}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLItemGroup7}
                ></SelectList>
              </div>
            </InputContainer> */}
            <InputContainer>
              <div className="w-1/4 pl-0">
                <Label name="Nhà SX" required={false} />
              </div>
              <div className="w-3/4">
                <SelectList
                  name="ManufacturerCode"
                  defaultValue={BHItem.ManufacturerCode}
                  onChange={handleChangeList}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLManufacturer}
                ></SelectList>
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 pl-0">
                <Label name="Xuất xứ" required={false} />
              </div>
              <div className="w-3/4 border-[#d6d6d6] border rounded-md">
                <Input
                  id="FManufactor"
                  name="FManufactor"
                  value={BHItem.FManufactor}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 pl-0">
                <Label name="Tên NSX" required={false} />
              </div>
              <div className="w-3/4 border-[#d6d6d6] border rounded-md">
                <Input
                  id="FManufactorName"
                  name="FManufactorName"
                  value={BHItem.FManufactorName}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 pl-0">
                <Label name="NCC Chính" required={true} />
              </div>
              <div className="w-3/4">
                <SelectList
                  name="VendorNo"
                  defaultValue={BHItem.VendorNo}
                  onChange={handleChangeList}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLVendor}
                ></SelectList>
              </div>
            </InputContainer>
            {/* <InputContainer>
              <div className="w-1/4 pl-0">
                <Label name="Tên NCC" required={false} />
              </div>
              <div className="w-3/4 border-[#d6d6d6] border rounded-md">
                <Input
                  id="FVendor"
                  name="FVendor"
                  value={BHItem.FVendor}
                  onChange={handleChange}
                />
              </div>
            </InputContainer> */}
            {/* <InputContainer>
              <div className="w-1/4 pl-0">
                <Label name="ĐVT" required={false} />
              </div>
              <div className="w-3/4 border-[#d6d6d6] border rounded-md">
                <Input
                  id="BaseUnitofMeasure"
                  name="BaseUnitofMeasure"
                  value={BHItem.BaseUnitofMeasure}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 pl-0">
                <Label name="ĐVT Bản" required={false} />
              </div>
              <div className="w-3/4 border-[#d6d6d6] border rounded-md">
                <Input
                  id="SalesUnitofMeasure"
                  name="SalesUnitofMeasure"
                  value={BHItem.SalesUnitofMeasure}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 pl-0">
                <Label name="DVT Mua" required={false} />
              </div>
              <div className="w-3/4 border-[#d6d6d6] border rounded-md">
                <Input
                  id="PurchUnitofMeasure"
                  name="PurchUnitofMeasure"
                  value={BHItem.PurchUnitofMeasure}
                  onChange={handleChange}
                />
              </div>
            </InputContainer> */}
            {/* <InputContainer>
              <div className="w-1/4 pl-0">
                <Label name="Giá vốn" required={false} />
              </div>
              <div className="w-3/4 border-[#d6d6d6] border rounded-md">
                <Input
                  type="number"
                  id="UnitCost"
                  name="UnitCost"
                  value={BHItem.UnitCost}
                  onChange={handleChange}
                />
              </div>
            </InputContainer> */}
            <InputContainer>
              <div className="w-1/4 pl-0">
                <Label name="Giá bán buôn" required={false} />
              </div>
              <div className="w-3/4 border-[#d6d6d6] border rounded-md">
                <Input
                  type="number"
                  id="UnitPrice"
                  name="UnitPrice"
                  value={BHItem.UnitPrice}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 pl-0">
                <Label name="Giá bán lẻ" required={false} />
              </div>
              <div className="w-3/4 border-[#d6d6d6] border rounded-md">
                <Input
                  type="number"
                  id="UnitPrice1"
                  name="UnitPrice1"
                  value={BHItem.UnitPrice1}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            {/* <InputContainer>
              <div className="w-1/4 pl-0">
                <Label name="Giá mua gần nhất" required={false} />
              </div>
              <div className="w-3/4 border-[#d6d6d6] border rounded-md">
                <Input
                  type="number"
                  id="StandardCost"
                  name="StandardCost"
                  value={BHItem.StandardCost}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 pl-0">
                <Label name="Giá mua sau CK gần nhất" required={false} />
              </div>
              <div className="w-3/4 border-[#d6d6d6] border rounded-md">
                <Input
                  type="number"
                  id="DutyUnitConversion"
                  name="DutyUnitConversion"
                  value={BHItem.DutyUnitConversion}
                  onChange={handleChange}
                />
              </div>
            </InputContainer> */}
            <InputContainer>
              <div className="w-1/4 pl-0">
                <Label name="Giá mua sau VAT gần nhất" required={false} />
              </div>
              <div className="w-3/4 border-[#d6d6d6] border rounded-md">
                <Input
                  type="number"
                  id="IngredientWeight"
                  name="IngredientWeight"
                  value={BHItem.IngredientWeight}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 pl-0">
                <Label name="Giá bán theo NCC" required={false} />
              </div>
              <div className="w-3/4 border-[#d6d6d6] border rounded-md">
                <Input
                  type="number"
                  id="UnitListPrice"
                  name="UnitListPrice"
                  value={BHItem.UnitListPrice}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 pl-0">
                <Label name="Áp giá bán theo NCC" required={false} />
              </div>
              <div className="w-3/4 py-1 border-[#d6d6d6] border rounded-md">
                <Checkbox
                  value={BHItem.FlushingMethod}
                  onChange={() => handleCheckbox("FlushingMethod")}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 pl-0">
                <Label name="Cộng giá bán lẻ(%)" required={false} />
              </div>
              <div className="w-3/4 border-[#d6d6d6] border rounded-md">
                <Input
                  type="number"
                  id="ParValueofConv"
                  name="ParValueofConv"
                  value={BHItem.ParValueofConv}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 pl-0">
                <Label name="Cộng giá bán buôn(%)" required={false} />
              </div>
              <div className="w-3/4 border-[#d6d6d6] border rounded-md">
                <Input
                  type="number"
                  id="Profit"
                  name="Profit"
                  value={BHItem.Profit}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 pl-0">
                <Label name="Nhóm CK" required={false} />
              </div>
              <div className="w-3/4">
                <SelectList
                  name="ItemGroup5"
                  defaultValue={BHItem.ItemGroup5}
                  onChange={handleChangeList}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLItemGroup5}
                ></SelectList>
              </div>
            </InputContainer>            
            <InputContainer>
              <div className="w-1/4 pl-0">
                <Label name="HH Không số lô/HSD" required={false} />
              </div>
              <div className="w-3/4 py-1 border-[#d6d6d6] border rounded-md">
                <Checkbox
                  value={BHItem.OrderTrackingPolicy}
                  onChange={() => handleCheckbox("OrderTrackingPolicy")}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 pl-0">
                <Label name="Số đăng ký" required={false} />
              </div>
              <div className="w-3/4 border-[#d6d6d6] border rounded-md">
                <Input
                  id="VisaIssuedNo"
                  name="VisaIssuedNo"
                  value={BHItem.VisaIssuedNo}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 pl-0">
                <Label name="Tên hàng hóa (Cũ)" required={false} />
              </div>
              <div className="w-3/4 border-[#d6d6d6] border rounded-md">
                <Input
                  id="Name3"
                  name="Name3"
                  value={BHItem.Name3}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 pl-0">
                <Label name="Mã cũ" required={false} />
              </div>
              <div className="w-3/4 border-[#d6d6d6] border rounded-md">
                <Input
                  id="No3"
                  name="No3"
                  value={BHItem.No3}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 pl-0">
                <Label name="Không nhập-xuất kho" required={false} />
              </div>
              <div className="w-3/4 py-1 border-[#d6d6d6] border rounded-md">
                <Checkbox
                  value={BHItem.Nonstock}
                  onChange={() => handleCheckbox("Nonstock")}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 pl-0">
                <Label name="Không kiểm tồn kho" required={false} />
              </div>
              <div className="w-3/4 py-1 border-[#d6d6d6] border rounded-md">
                <Checkbox
                  value={BHItem.InventoryValueZero}
                  onChange={() => handleCheckbox("InventoryValueZero")}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 pl-0">
                <Label name="Website/DMS" required={false} />
              </div>
              <div className="w-3/4 py-1 border-[#d6d6d6] border rounded-md">
                <Checkbox
                  value={BHItem.OnWeb}
                  onChange={() => handleCheckbox("OnWeb")}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 pl-0">
                <Label name="Hạn mức tồn" required={false} />
              </div>
              <div className="w-3/4 border-[#d6d6d6] border rounded-md">
                <Input
                  type="number"
                  id="MinimumOrderQuantity"
                  name="MinimumOrderQuantity"
                  value={BHItem.MinimumOrderQuantity}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 pl-0">
                <Label name="Khóa" required={false} />
              </div>
              <div className="w-3/4 py-1 border-[#d6d6d6] border rounded-md">
                <Checkbox
                  value={BHItem.Blocked}
                  onChange={() => handleCheckbox("Blocked")}
                />
              </div>
            </InputContainer>
            {/* <InputContainer>
              <div className="w-1/4 pl-0">
                <Label name="Bar Code" required={false} />
              </div>
              <div className="w-3/4 border-[#d6d6d6] border rounded-md">
                <Input
                  id="No2"
                  name="No2"
                  value={BHItem.No2}
                  onChange={handleChange}
                />
              </div>
            </InputContainer> */}
            <InputContainer>
              <div className="w-1/4 pl-0">
                <Label name="Thành phẩm" required={false} />
              </div>
              <div className="w-3/4 border-[#d6d6d6] border rounded-md">
                <Input
                  id="SymbolItem"
                  name="SymbolItem"
                  value={BHItem.SymbolItem}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            {/* <InputContainer>
              <div className="w-1/4 pl-0">
                <Label type="date " name="Ngày Tạo" required={false} />
              </div>
              <div className="w-3/4 border-[#d6d6d6] border rounded-md">
                <Input
                  type="date"
                  id="PostingDate"
                  name="PostingDate"
                  value={BHItem.PostingDate}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 pl-0">
                <Label name="Trạng Thái" required={false} />
              </div>
              <div className="w-3/4 border-[#d6d6d6] border rounded-md">
                <SelectList
                  name="Status"
                  defaultValue={BHItem.Status}
                  onChange={handleChangeList}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLStatus}
                ></SelectList>
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 pl-0">
                <Label name="Người Tạo" required={false} />
              </div>
              <div className="w-3/4 border-[#d6d6d6] border rounded-md">
                <Input
                  id="LoginID"
                  name="LoginID"
                  value={BHItem.LoginID}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 pl-0">
                <Label name="Search Name" required={false} />
              </div>
              <div className="w-3/4 border-[#d6d6d6] border rounded-md">
                <Input
                  id="SearchName"
                  name="SearchName"
                  value={BHItem.SearchName}
                  onChange={handleChange}
                />
              </div>
            </InputContainer> */}
          </div>
          <div className="footerModal">
            {parseInt(BHItem.RowID) < 1 && typeModal === 1 ? (
              <button
                className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                type="button"
                onClick={debounce(() => {
                  AddNewRow();
                }, 500)}
              >
                Thêm mới
              </button>
            ) : null}
            {parseInt(BHItem.RowID) > 0 && typeModal === 2 ? (
              <button
                className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                type="button"
                onClick={debounce(() => {
                  UpdateRow();
                }, 500)}
              >
                Cập nhật
              </button>
            ) : null}
            <button
              className="flex bg-[#f56f3f] text-white hover:bg-[#f56f3f] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
              type="button"
              onClick={() => {
                CloseModal();
                ResetValueColumn();
              }}
            >
              Hủy bỏ
            </button>
          </div>
        </div>
      );
    } else if (typeModal === 104) {
      return (
        <div className="modaldiv3">
          <div
            className={`headerModal ${typeWModal === "e"
                ? "bg-[#ff0000]"
                : typeWModal === "w"
                  ? "bg-[#fab237]"
                  : typeWModal === "s"
                    ? "bg-[#02ad24]"
                    : null
              }`}
          >
            <h3
              className={`text-lg font-bold ${typeWModal !== "" ? "text-[#fff]" : null
                }`}
            >
              {titleModal}
            </h3>
            <button
              className="btnCloseModal"
              onClick={() => {
                CloseModal();
                ResetValueColumn();
              }}
            >
              {" "}
              <GrClose
                size={18}
                color={typeWModal !== "" ? "#fff" : "#787878"}
              />
            </button>
          </div>
          <div className="bodyModal">
            <p className="leading-relaxed text-wrap">{contentModal}</p>
          </div>
          <div className="footerModal">
            <button
              className="text-[#3953bb] background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
              type="button"
              onClick={debounce(() => {
                Delete();
              }, 500)}
            >
              Yes
            </button>
            <button
              className="text-[#3953bb] background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
              type="button"
              onClick={() => {
                CloseModal();
                setBHItem(initBHItem);
              }}
            >
              No
            </button>
          </div>
        </div>
      );
    } else if (typeModal === 500) {
      //Form filter
      return (
        <div className="modaldiv3">
          <div
            className={`headerModal ${typeWModal === "e"
                ? "bg-[#ff0000]"
                : typeWModal === "w"
                  ? "bg-[#fab237]"
                  : typeWModal === "s"
                    ? "bg-[#02ad24]"
                    : null
              }`}
          >
            <h3
              className={`text-lg font-bold ${typeWModal !== "" ? "text-[#fff]" : null
                }`}
            >
              {titleModal}
            </h3>
            <button className="btnCloseModal" onClick={() => CloseModal()}>
              {" "}
              <GrClose
                size={18}
                color={typeWModal !== "" ? "#fff" : "#787878"}
              />
            </button>
          </div>
          <div className="bodyModal2 flex flexjustify-center items-center  max-w-2xl md:w-screen flex-wrap">
            <div className="md:flex md:items-center mb-4 w-80">
              <div className="md:w-1/3">
                <label className="block md:text-right mb-1 md:mb-0 pr-4 text-[13px]">
                  T.Thái HH:
                </label>
              </div>
              <div className="md:w-2/3">
                <div className="relative mt-auto">
                  <Select
                    mode=""
                    className="w-full flex-wrap text-[13px]"
                    id="select1"
                    allowClear
                    value={FFTTHH}
                    onChange={(value) => {
                      setFFTTHH(value);
                    }}
                  >
                    {ListFFTTHH.map(({ label, value }) => {
                      return (
                        <Select.Option value={value} key={label}>
                          {label}
                        </Select.Option>
                      );
                    })}
                  </Select>
                </div>
              </div>
            </div>
            {/* <div className="md:flex md:items-center mb-4 w-80">
              <div className="md:w-1/3">
                <label className="block md:text-right mb-1 md:mb-0 pr-4 text-[13px]">
                  Nhóm Kho:
                </label>
              </div>
              <div className="md:w-2/3">
                <div className="relative mt-auto">
                  <Select
                    mode=""
                    className="w-full flex-wrap text-[13px]"
                    id="select1"
                    allowClear
                    value={FFItemGroup1}
                    onChange={(value) => {
                      setFFItemGroup1(value);
                    }}
                  >
                    {ListFFItemGroup1.map(({ label, value }) => {
                      return (
                        <Select.Option value={value} key={label}>
                          {label}
                        </Select.Option>
                      );
                    })}
                  </Select>
                </div>
              </div>
            </div> */}
          </div>
          <div className="footerModal">
            <button
              className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
              type="button"
              onClick={() => {
                setShowModal(false);
                GetListDef(1);
              }}
            >
              <BsSearch size={20} color="#fff" className="mr-1" />
              Tìm kiếm
            </button>
          </div>
        </div>
      );
    }
  };

  const OpenDetail = async () => {
    //console.log("A", itemSelect)
    if (itemSelect) {
      setBHItem(itemSelect);
      
      // await GetListItem(1, strSQLUnitMeasures(itemSelect.No), listUnitMeasure);
      // await GetListItem(1, strSQLSalePrice(itemSelect.No), listSalePrice);
      // await GetListItem(1, strSQLValueEntry(itemSelect.No), listValueEntry);
      //await GetListItemUM(itemSelect.No);
        // await GetListCPJ(1);
      
      setTabview("d");
    }
    
  };
  // const [showNotic, setShowNotic] = useState(false);
  // const [typeNotic, setTypeNotic] = useState(0);
  // const [typeWNotic, setTypeWNotic] = useState("");
  // const [titleNotic, setTitleNotic] = useState("");
  // const [contentNotic, setContentNotic] = useState("");
  // const OpenNotic = (type, title, content, typeW, item) => {
  //   setShowNotic(true);
  //   setTypeNotic(type);
  //   setTitleNotic(title);
  //   setContentNotic(content);
  //   setTypeWNotic(typeW);
  // };
  // const CloseNotic = () => {
  //   setShowNotic(false);
  //   setTypeNotic(0);
  //   setTitleNotic("");
  //   setContentNotic("");
  //   setTypeWNotic("");
  // };
  // const ReturnNotic = () => {
  //   if (typeNotic === 0) {
  //     return (
  //       <div className="modaldiv3">
  //         <div
  //           className={`headerModal ${typeWNotic === "e"
  //               ? "bg-[#ff0000]"
  //               : typeWNotic === "w"
  //                 ? "bg-[#fab237]"
  //                 : typeWNotic === "s"
  //                   ? "bg-[#02ad24]"
  //                   : null
  //             }`}
  //         >
  //           <h3
  //             className={`text-lg font-bold ${typeWNotic !== "" ? "text-[#fff]" : null
  //               }`}
  //           >
  //             {titleNotic}
  //           </h3>
  //           <button className="btnCloseModal" onClick={() => CloseNotic()}>
  //             {" "}
  //             <GrClose
  //               size={18}
  //               color={typeNotic !== "" ? "#fff" : "#787878"}
  //             />
  //           </button>
  //         </div>
  //         <div className="bodyModal">
  //           <p className="leading-relaxed text-wrap">{contentNotic}</p>
  //         </div>
  //         <div className="footerModal">
  //           <button
  //             className="text-red-500 background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
  //             type="button"
  //             onClick={() => CloseNotic()}
  //           >
  //             Close
  //           </button>
  //         </div>
  //       </div>
  //     );
  //   }
  // };

  //useState
  // const [InsertTable, setInsertTable] = useState([]);
  const [loading, setLoading] = useState(true);
  const [listDef, setListDef] = useState([]);
  const [listDefFilter, setListDefFilter] = useState([]);
  const [PageF, setPageF] = useState(1);
  const [frRecord, setFrRecord] = useState(0);
  const [toRecord, setToRecord] = useState(0);
  const [ListRecord, setListRecord] = useState(0);
  //const [textSearch, setTextSearch] = useState("");
  const [itemSelect, setItemSelect] = useState([]);


  // const [listUnitMeasure, setListUnitMeasure] = useState({
  //   listItem: [],
  //   listItemFilter: [],
  //   PageF: 1,
  //   frRecord: 0,
  //   toRecord: 0,
  //   listRecord: 0,
  //   textSearch: "",
  // })
  //const [itemSelectUM, setItemSelectUM] = useState([]);
  // const ResetValueColumnUM = () => {
  //   setItemSelectUM([]);
  // }
  //Sale Price
  
  // const [listSalePrice, setListSalePrice] = useState({
  //   listItem: [],
  //   listItemFilter: [],
  //   PageF: 1,
  //   frRecord: 0,
  //   toRecord: 0,
  //   ListRecord: 0,
  //   textSearch: "",
  // })
  // const [listValueEntry, setListValueEntry] = useState({
  //   listItem: [],
  //   listItemFilter: [],
  //   PageF: 1,
  //   frRecord: 0,
  //   toRecord: 0,
  //   ListRecord: 0,
  //   textSearch: "",
  // });
  //const [itemSelectSP, setItemSelectSP] = useState([]); 


  const ResetValueColumn = () => {//
    setBHItem(initBHItem);
    if (Tabview === "g") {
      setItemSelect([]);
    }
  };
  const GetListDef = async (p) => {
    setLoading(true);
    let strSQL = " ";
    strSQL += `
        SELECT a.[RowID],a.[No_] No,a.[Name] Name,a.[Description 2] Description2,a.[Durability] Durability,a.[Description] Description,a.[OnWeb],
        a.[Item Category Code] ItemCategoryCode,a.[Class] Class,a.[Sub Group Code] SubGroupCode,a.[Type] Type,a.[Product Group Code] ProductGroupCode,
        a.[Item Group 1] ItemGroup1,a.[Item Group 3] ItemGroup3,a.[Item Group 4] ItemGroup4,a.[Item Group 7] ItemGroup7,a.[Manufacturer Code] ManufacturerCode,
        a.[FManufactor] FManufactor,a.[FManufactorName] FManufactorName,a.[Vendor No_] VendorNo,a.[FVendor] FVendor,a.[Base Unit of Measure] BaseUnitofMeasure,
        a.[Sales Unit of Measure] SalesUnitofMeasure,a.[Purch_ Unit of Measure] PurchUnitofMeasure,a.[Unit Cost] UnitCost,a.[Unit Price] UnitPrice,
        a.[Unit Price 1] UnitPrice1,a.[Standard Cost] StandardCost,a.[Duty Unit Conversion] DutyUnitConversion,a.[Ingredient Weight] IngredientWeight,
        a.[Unit List Price] UnitListPrice,a.[Flushing Method] FlushingMethod,a.[Par Value of Conv_] ParValueofConv,a.[Profit %] Profit,a.[Item Group 5] ItemGroup5,
        a.[VAT Prod_ Posting Group] VATProdPostingGroup,a.[Inventory Posting Group] InventoryPostingGroup,a.[Order Tracking Policy] OrderTrackingPolicy,
        a.[Visa Issued No_] VisaIssuedNo,a.[Name 3] Name3,a.[No_ 3] No3,a.[Nonstock] Nonstock,a.[Inventory Value Zero] InventoryValueZero,
        a.[Minimum Order Quantity] MinimumOrderQuantity,a.[Blocked] Blocked,a.[No_ 2] No2,a.[Symbol Item] SymbolItem,a.[Posting Date] PostingDate,
        a.[Status] Status,a.[Login ID] LoginID,a.[Search Name] SearchName,a.[Last Date Modified] LastDateModified,a.[Last User Modified] LastUserModified
        ,ca.[Description] CateName,cl.[Name] ClassesName,s.[Description] ItemSubgroupName,d.[Description] [StatusName],c.[Description] [ProductGroupName],g.[Description] [ItemGroup4Name]           
        FROM Item a
        left join [Item Category] ca on ca.Code = a.[Item Category Code]
        left join [Classes] cl on cl.Code = a.[Class]
        left join [Item Sub group 1] s on s.Code = a.[Sub Group Code]
        left join [DataIntLookup] d on d.Code = a.[Status] AND d.[YourReference]=N'item' AND d.[Type]=0
        left join [Item Character Group] c on a.[Product Group Code]=c.[Code] 
        left join [Item Group 4] g on a.[Item Group 4]=d.[Code]
        WHERE 
        a.[Blocked] = ${parseInt(FFTTHH)} 
        ORDER BY a.[No_]
      `;// --a.[Item Group 1] = N'${FFItemGroup1}' and 
    let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
    if (h) {
      let list = h.value[0];
      let fp = 0;
      if (p <= 1) {
        fp = 0;
        setPageF(1);
      } else {
        fp = p - 1;
        setPageF(p);
      }
      let list2 = list.filter(
        (item, i) => i >= fp * PageRecord && i < PageRecord * p
      );
      setListDef(list);
      setListDefFilter(list2);
      setListRecord(list.length);
      setFrRecord(parseInt(fp * PageRecord + 1));
      let tr = parseInt(PageRecord * p);
      if (tr > list.length) {
        tr = list.length;
      }
      setToRecord(tr);
    }
    setLoading(false);
  };
  const NextPreviousList = (p) => {
    setLoading(true);
    let fp = p - 1;
    if (PageRecord * p > listDef.length) {
      fp = Math.ceil(listDef.length / PageRecord) - 1;
      p = listDef.length / PageRecord;
    }
    if (fp < 0) {
      fp = 0;
      p = 1;
    }
    setPageF(p);
    let list2 = listDef.filter(
      (item, i) => i >= fp * PageRecord && i < PageRecord * p
    );
    setListDefFilter(list2);
    setFrRecord(parseInt(fp * PageRecord + 1));
    let tr = parseInt(PageRecord * p);
    if (tr > listDef.length) {
      tr = listDef.length;
    }
    setToRecord(tr);
    setLoading(false);
  };
  const ReloadDataSelected = async (itemno) => {
    setLoading(true);
    setItemSelect(null);
    let strSQL = `
      SELECT a.[RowID],a.[No_] No,a.[Name] Name,a.[Description 2] Description2,a.[Durability] Durability,a.[Description] Description,a.[OnWeb],
      a.[Item Category Code] ItemCategoryCode,a.[Class] Class,a.[Sub Group Code] SubGroupCode,a.[Type] Type,a.[Product Group Code] ProductGroupCode,
      a.[Item Group 1] ItemGroup1,a.[Item Group 3] ItemGroup3,a.[Item Group 4] ItemGroup4,a.[Item Group 7] ItemGroup7,a.[Manufacturer Code] ManufacturerCode,
      a.[FManufactor] FManufactor,a.[FManufactorName] FManufactorName,a.[Vendor No_] VendorNo,a.[FVendor] FVendor,a.[Base Unit of Measure] BaseUnitofMeasure,
      a.[Sales Unit of Measure] SalesUnitofMeasure,a.[Purch_ Unit of Measure] PurchUnitofMeasure,a.[Unit Cost] UnitCost,a.[Unit Price] UnitPrice,
      a.[Unit Price 1] UnitPrice1,a.[Standard Cost] StandardCost,a.[Duty Unit Conversion] DutyUnitConversion,a.[Ingredient Weight] IngredientWeight,
      a.[Unit List Price] UnitListPrice,a.[Flushing Method] FlushingMethod,a.[Par Value of Conv_] ParValueofConv,a.[Profit %] Profit,a.[Item Group 5] ItemGroup5,
      a.[VAT Prod_ Posting Group] VATProdPostingGroup,a.[Inventory Posting Group] InventoryPostingGroup,a.[Order Tracking Policy] OrderTrackingPolicy,
      a.[Visa Issued No_] VisaIssuedNo,a.[Name 3] Name3,a.[No_ 3] No3,a.[Nonstock] Nonstock,a.[Inventory Value Zero] InventoryValueZero,
      a.[Minimum Order Quantity] MinimumOrderQuantity,a.[Blocked] Blocked,a.[No_ 2] No2,a.[Symbol Item] SymbolItem,a.[Posting Date] PostingDate,
      a.[Status] Status,a.[Login ID] LoginID,a.[Search Name] SearchName,a.[Last Date Modified] LastDateModified,a.[Last User Modified] LastUserModified
      ,ca.[Description] CateName,cl.[Name] ClassesName,s.[Description] ItemSubgroupName,d.[Description] [StatusName],c.[Description] [ProductGroupName],g.[Description] [ItemGroup4Name]           
      ,COUNT(*) OVER() AS TotalRows
      FROM Item a
      left join [Item Category] ca on ca.Code = a.[Item Category Code]
      left join [Classes] cl on cl.Code = a.[Class]
      left join [Item Sub group 1] s on s.Code = a.[Sub Group Code]
      left join [DataIntLookup] d on d.Code = a.[Status] AND d.[YourReference]=N'item' AND d.[Type]=0
      left join [Item Character Group] c on a.[Product Group Code]=c.[Code] 
      left join [Item Group 4] g on a.[Item Group 4]=d.[Code]
      WHERE a.[No_] = N'${itemno}' `;
    let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
    if (h) {
      let list = h.value[0];
      if(list){
        let item = list[0];
        setItemSelect(item);
        setBHItem(item);
      }
    }
    setLoading(false);
  };
  const AddNewRow = async () => {
    setLoading(true);
    let check = true;
    let Error = "";
    if (BHItem.Name === null) {
      check = false;
      Error += "Tên Hàng Hóa bắt buộc nhập!!!. ";
    } else if (BHItem.No.length < 1) {
      check = false;
      Error += "Nhóm mã hàng hóa bắt buộc nhập!!!. ";
    } else if (BHItem.InventoryPostingGroup.length < 1) {
      check = false;
      Error += "Nhóm định khoản hàng hóa bắt buộc nhập!!!. ";
    } else if (BHItem.VATProdPostingGroup.length < 1) {
      check = false;
      Error += "Nhóm định khoản hàng hóa bắt buộc nhập!!!. ";
    } else if (BHItem.ItemGroup1.length < 1) {
      check = false;
      Error += "Nhóm kho bắt buộc nhập!!!. ";
    } else if (BHItem.ItemCategoryCode.length < 1) {
      check = false;
      Error += "Ngành hàng bắt buộc nhập!!!. ";
    } 
    // else if (BHItem.VendorNo.length < 1) {
    //   check = false;
    //   Error += "NCC Chính bắt buộc nhập!!!. ";
    // }
    //console.log("A",check)
    if (check === false) {
      setNotic({
        result: "error",
        message: Error,
      });
    } else {
      //setStrErr("");
      let so = await AccessData.GenerateOrderNo(
        idsql,
        pwsql,
        "Item",
        `and [Code] = '${BHItem.No}'`
      );
      let sqlInsert = await AccessData.SQLInsert(
        "Item",
        columnTable,
        columnTableNoBracket,
        BHItem,
        data,
        listTypeOfBHItem,
        idsql,
        pwsql
      );
      sqlInsert = sqlInsert.replaceAll("_0No_0_", so);
      let pC = await AccessData.SetDatabase(idsql, pwsql, sqlInsert);
      if (pC.value[0].toString() === "success") {
        ResetValueColumn();       
        setNotic({
          result: "success",
          message: "Tạo mới mã " + so + " thành công!!!"
        });
        await GetListDef(pageRow);
        await ReloadDataSelected(so);
        setTabview("d");
        CloseModal();
      } else {
        console.log(pC.value[0].toString());
        setNotic({
          result: "error",
          message: "Lỗi không thể tạo mới!!!"
        });
      }
    }
    setLoading(false);
  };

  const UpdateRow = async () => {
    setLoading(true);
    let check = true;
    let Error = "";
    if (BHItem.Name === null) {
      check = false;
      Error += "Tên Hàng Hóa bắt buộc nhập!!!. ";
    } else if (BHItem.No.length < 1) {
      check = false;
      Error += "Nhóm mã hàng hóa bắt buộc nhập!!!. ";
    } else if (BHItem.InventoryPostingGroup.length < 1) {
      check = false;
      Error += "Nhóm định khoản hàng hóa bắt buộc nhập!!!. ";
    } else if (BHItem.VATProdPostingGroup.length < 1) {
      check = false;
      Error += "Nhóm định khoản hàng hóa bắt buộc nhập!!!. ";
    } else if (BHItem.ItemGroup1.length < 1) {
      check = false;
      Error += "Nhóm kho bắt buộc nhập!!!. ";
    } else if (BHItem.ItemCategoryCode.length < 1) {
      check = false;
      Error += "Ngành hàng bắt buộc nhập!!!. ";
    } 
    // else if (BHItem.VendorNo.length < 1) {
    //   check = false;
    //   Error += "NCC Chính bắt buộc nhập!!!. ";
    // }
    if (check === false) {
      setNotic({
        result: "error",
        message: Error
      })
      setLoading(false);
    } else {
      let sqlUpdate = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Item",
        `[Name]=N'${BHItem.Name}',
        [Description 2]=N'${BHItem.Description2}',
        [Durability]=N'${BHItem.Durability}',
        [Description]=N'${BHItem.Description}',
        [Item Category Code]=N'${BHItem.ItemCategoryCode}',
        [Class]=N'${BHItem.Class}',
        [Sub Group Code]=N'${BHItem.SubGroupCode}',
        [Type]=${BHItem.Type},
        [Product Group Code]=N'${BHItem.ProductGroupCode}',
        [Item Group 1]=N'${BHItem.ItemGroup1}',
        [Item Group 3]=N'${BHItem.ItemGroup3}',
        [Item Group 4]=N'${BHItem.ItemGroup4}',
        [Item Group 7]=N'${BHItem.ItemGroup7}',
        [Manufacturer Code]=N'${BHItem.ManufacturerCode}',
        [FManufactor]=N'${BHItem.FManufactor}',
        [FManufactorName]=N'${BHItem.FManufactorName}',
        [Vendor No_]=N'${BHItem.VendorNo}',
        [FVendor]=N'${BHItem.FVendor}',
        [Base Unit of Measure]=N'${BHItem.BaseUnitofMeasure}',
        [Sales Unit of Measure]=N'${BHItem.SalesUnitofMeasure}',
        [Purch_ Unit of Measure]=N'${BHItem.PurchUnitofMeasure}',
        [Unit Cost]=${BHItem.UnitCost},
        [Unit Price]=N'${BHItem.UnitPrice}',
        [Unit Price 1]=${BHItem.UnitPrice1},
        [Standard Cost]=${BHItem.StandardCost},
        [Duty Unit Conversion]=${BHItem.DutyUnitConversion},
        [Ingredient Weight]=${BHItem.IngredientWeight},
        [Unit List Price]=${BHItem.UnitListPrice},
        [Flushing Method]=${BHItem.FlushingMethod},
        [Par Value of Conv_]=${BHItem.ParValueofConv},
        [Profit %]=${BHItem.Profit},
        [Item Group 5]=N'${BHItem.ItemGroup5}',
        [VAT Prod_ Posting Group]=N'${BHItem.VATProdPostingGroup}',
        [Inventory Posting Group]=N'${BHItem.InventoryPostingGroup}',
        [Order Tracking Policy]=${BHItem.OrderTrackingPolicy},
        [Visa Issued No_]=N'${BHItem.VisaIssuedNo}',
        [Name 3]=N'${BHItem.Name3}',
        [No_ 3]=N'${BHItem.No3}',
        [OnWeb]=${BHItem.OnWeb},
        [Nonstock]=${BHItem.Nonstock},
        [Inventory Value Zero]=${BHItem.InventoryValueZero},
        [Minimum Order Quantity]=${BHItem.MinimumOrderQuantity},
        [Blocked]=${BHItem.Blocked},
        [No_ 2]=N'${BHItem.No2}',
        [Symbol Item]=N'${BHItem.SymbolItem}',
        [Search Name]=N'${BHItem.SearchName}',
        [Last Date Modified]='${moment(new Date()).format("yyyy-MM-DD HH:mm:ss")}',
        [Last User Modified]=N'${userID}'`
        ,`[RowID]=${BHItem.RowID}`);
      let pC = await AccessData.SetDatabase(idsql, idsql, sqlUpdate);
      if (pC.value[0].toString() === "success") {
        await GetListDef(PageF);        
        await ReloadDataSelected(BHItem.No);
        setNotic({
          result: "success",
          message: "Bạn đã cập nhật " +
          BHItem.No.toString() +
          " - " +
          BHItem.Name.toString() +
          " thành công!!!\r\n"
        })
        CloseModal();
        setLoading(false);
        //ResetValueColumn();
      } else {
        console.log(pC.value[0].toString());
        setNotic({
          result: "error",
          message: "Lỗi không thể cập nhật??? " + pC.value[0].toString()
        })
        setLoading(false);
      }
    }
  };


  const Delete = async () => {
    setLoading(true);
    let check = true;
    let error = "";
    let checkValueEntry = await AccessData.GetDataTable(idsql, pwsql, strSQLCheckValueEntry(itemSelect.No));
    // console.log(checkValueEntry.value[0].length)
    if (!itemSelect) {
      check = false;
      error += "Bạn chưa chọn dữ liệu cần xóa!!!\r\n ";
    }
    else if (itemSelect.Status === 2) { 
      //Đã duyệt không được xóa
      check = false;
      error += `Hàng hóa ${itemSelect.No} - ${itemSelect.Name} đã duyệt`;
    }
    else if(checkValueEntry.value[0].length>0){
      check = false;
      error += `Hàng hóa ${itemSelect.No} - ${itemSelect.Name} đã mở sổ`;
    }
    // console.log(check +"-"+ error)
    if (check === false) {
      setNotic({
        result: "error",
        message: error,
      });
    } else {   
      let strSqlDeleteItem = `DELETE FROM [Item] WHERE [RowID] =${AccessData.IsDBNULL(itemSelect.RowID, 0)};`;
      strSqlDeleteItem += `DELETE FROM [Sales Price] Where [Item No_] = N'${itemSelect.No}';`
      strSqlDeleteItem += `DELETE FROM [Item Unit of Measure] Where [Item No_] = N'${itemSelect.No}';`
      // console.log(strSqlDeleteItem)
      let pC = await AccessData.SetDatabase(idsql, idsql, strSqlDeleteItem);
      if (pC.value[0].toString() === "success") {
        setNotic({
          result: "success",
          message: "Bạn đã xóa " +
          AccessData.IsDBNULL(itemSelect.No, "") +
          " - " +
          AccessData.IsDBNULL(itemSelect.Name, "") +
          " thành công!!!",
        });
        await GetListDef(PageF);
        setTabview("g");
        CloseModal();
        ResetValueColumn();
      } else {
        console.log(pC.value[0].toString());
        setNotic({
          result: "error",
          message: "Lỗi không thể xóa??? " + pC.value[0].toString(),
        });
      }
    }
    setLoading(false);
  };

  const ClickRow = async (item, t) => {
    if (Tabview === "g") {
      if (itemSelect === item) {
        setItemSelect([]);
      } else {
        setItemSelect(item);
      }
    }    

  };
  const HandlerPagination = (p, itemlist, type) => {
    if (type === 0) {
      NextPreviousList(p);
    } 
    // else if (type === 1) {
    //   NextPreviousListItem(p, itemlist);
    // }
  }
  const RollBackMainPage = async () =>{
    setTabview("g"); 
    ResetValueColumn();
  }
  useEffect(() => {
    (async () => {
      await GetListDef(1);
      // GetListUM(1);
      let t = AccessData.CheckRolesUser(UserRoles, codemenu);
      setMenuRoles(t[0]);
    })();
    window.addEventListener("keydown", (e) => {
      // if (e.key === 'Escape') {
      //     setItemSelect([]);
      // }
    });
  }, []);
  return (
    <div className="flex flex-wrap h-full w-full bg-transparent bg-cover py-1 px-1">
      <div className="w-screen h-7 flex cursor-pointer hover:underline hover:underline-offset-1">
        {/* <Icons.BsArrowLeft className="self-center mr-2" size={20} onClick={() => { props.handler('', -1) }} />
                <p className="self-center font-medium">{scrname}</p> */}
            <div className="w-full h-7 flex">
                <HeaderPage type={0} scrname={scrname} handler={props.handler} />
            </div>
      </div>
      {Tabview === "g" &&
        (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
        <div className="flex flex-wrap bg-[#fff] min-h-[600px] overflow-x-hidden py-1 px-1">
          <div className="flex flex-wrap w-screen items-center cursor-pointer">
            <div
              className="divbutonH bg-[#0F3ED5]"
              title="Reload dữ liệu"
              onClick={debounce(() => {
                GetListDef(1);
              }, 500)}
            >
              <BsArrowClockwise size={18} color="#fff" />
            </div>
            {parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1 ? (
              <div
                className="divbutonH bg-[#02c41c] hover:bg-green-600"
                title="Thêm mới dữ liệu"
                onClick={() => {
                  OpenModal(1, "Thêm mới dữ liệu", "", "", null);
                }}
              >
                <FaPlus size={18} color="#fff" title="Thêm mới dữ liệu" />
              </div>
            ) : null}
            
            {itemSelect && parseInt(itemSelect.RowID) > 0 &&
              (parseInt(MenuRoles.All) === 1 ||
                parseInt(MenuRoles.Read) === 1) ? (
              <div
                className="divbutonH bg-[#0F3ED5]"
                title="Xem thông tin"
                onClick={() => {
                  //OpenModal(22, "Xem thông tin dữ liệu", "", "", itemSelect);
                  OpenDetail();
                }}
              >
                <BsInfo size={20} color="#fff" />
              </div>
            ) : null}
            <div className="flex ml-auto">              
              <InputSearchList type={0} listDef={listDef} setListDefFilter={setListDefFilter} PageF={PageF}
                setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
              {/* <div className="divSearchH">
                <input
                  type="text"
                  id="txtsearch"
                  value={textSearch}
                  onChange={(e) => {
                    searchListDef(e.target.value);
                  }}
                  className="h-7 text-[#000] block flex-1 min-w-0 w-full text-[13px] outline-0"
                  placeholder="Search here..."
                />
              </div> */}
              <div
                className="divbtnFilterH bg-[#fff]"
                title="Lọc dữ liệu"
                onClick={() => {
                  OpenModal(500, "Lọc dữ liệu", "Lọc dữ liệu", "", null);
                }}
              >
                <TfiFilter size={20} color="#000" />
              </div>
            </div>
          </div>
          <div className={`${AccessData.TableHO} w-screen overflow-auto my-2 flex items-start`}> {/* h-[calc(100vh-170px)] */}
            <TableAutomatic
              List={listDef}
              ListFilter={listDefFilter}
              ClickRow={ClickRow}
              RowSelect={itemSelect}
              ColumnKey={"RowID"}
              SumColumn={false}
              indexCol={true}
              FixColumn={2}
              ArrayColumn={{
                  Title: ['Mã HH','Tên hàng hóa','Hoạt chất','Hàm lượng/Nồng độ','Quy cách','Ngành hàng','Nhóm dược lý','Nhóm KSĐB','Thuốc kê đơn(Rx)','Dạng bào chế','Nhóm kho','Nhóm NCC','Phân loại NCC','Nhà SX','Xuất xứ','NCC chính','Tên NCC','Nhóm VAT','Nhóm ĐK','ĐVT','ĐVT bán','ĐVT mua','Giá vốn','Giá bán buôn','Giá bán lẻ','Giá mua gần nhất','Nhóm CK','HH không số lô/HSD','Số ĐK','Không nhập-xuất kho','Không kiểm tồn kho','Website/DMS','Đ.Mức tồn','Khóa','Trạng thái','Người tạo','Ngày Tạo','Người cập nhật','Ngày cập nhật'],
                  Column: ['No','Name','Description2','Durability','Description','CateName','ClassesName','ItemSubgroupName','Type','ProductGroupName','ItemGroup1','ItemGroup3','ItemGroup4Name','ManufacturerCode','FManufactor','VendorNo','FVendor','VATProdPostingGroup','InventoryPostingGroup','BaseUnitofMeasure','SalesUnitofMeasure','PurchUnitofMeasure','UnitCost','UnitPrice','UnitPrice1','StandardCost','ItemGroup5','OrderTrackingPolicy','VisaIssuedNo','Nonstock','InventoryValueZero','OnWeb','MinimumOrderQuantity','Blocked','StatusName','LoginID','PostingDate','LastUserModified','LastDateModified',],
                  ColumnType: ['', '', '', '', '', '', '', '', 'checkbox|1', '', '', '', '', '', '', '', '', '', '', '', '', '', 'n|2', 'n|2', 'n|2', 'n|2', '', 'checkbox|1', '', 'checkbox|1', 'checkbox|1','checkbox|1', 'n|2', 'checkbox|1', '', '', 'd', '', 'd'],
                  ColumnClass: ['left-10 min-w-20 max-w-20','left-[120px]', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '',  '', '', ''],
                  ColumnFormat: ['', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '',  ''],
                  ReturnSumColumn: ['', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '',  ''],
                  ColumnLookup:[],
                  ListLookup: []
              }}
              ArrayStyleRow={{
                  Column: ["Status","Status","Blocked"],
                  Logic: ["=","=","="],
                  ValueLogic: [2,104,1],
                  Style: ["trSt2","trDeleted","trDeleted"]
              }}
          />            
            
          </div>
            <div className="flex flex-wrap w-screen items-center">
              <div className='flex ml-auto'>
                <Pagination type={0} HandlerPagination={HandlerPagination} listpage={{ Listtype: 0, List: listDef, ListRecord: ListRecord, frRecord: frRecord, toRecord: toRecord, PageF: PageF }} params={{ bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "" }} />
              </div>
            </div>
        </div>
      ) : null}
      {Tabview === "d" ?
        <div className='flex flex-wrap content-start bg-[#fff] min-h-[600px] overflow-x-hidden py-1 px-1'>
          <div className="flex flex-wrap w-screen items-center cursor-pointer py-2">
            <div className="flex w-full">
              <div className='flex flex-wrap w-3/12'>                
                <Button type={9} {...props} item={null} hide={false} HandleButtonClick={RollBackMainPage} params={{}}/>
                <div className="flex w-5 max-[599px]:w-0"></div>
                {itemSelect && parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) < 2 &&
                  (parseInt(MenuRoles.All) === 1 ||
                    parseInt(MenuRoles.Edit) === 1) ? (
                  <div
                    className="divbutonH bg-orange-300 hover:bg-orange-400"
                    title="Chỉnh sửa dữ liệu"
                    onClick={() => { OpenModal(2, "Chỉnh sửa dữ liệu", "", "", itemSelect); }}
                  >
                    <RiEdit2Line size={18} color="#fff" title="Chỉnh sửa" />
                  </div>
                ) : null}
                {itemSelect && parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) < 2 &&
                  (parseInt(MenuRoles.All) === 1 ||
                    parseInt(MenuRoles.Delete) === 1) ? (
                  <div
                    className="divbutonH bg-red-600 hover:bg-red-700"
                    title="Xóa dữ liệu"
                    onClick={() => {
                      OpenModal(104, "Warning", "Bạn chắc chắn muốn xóa dữ liệu???\r\n " + AccessData.IsDBNULL(itemSelect.Code, "") + " - " + AccessData.IsDBNULL(itemSelect.Name, ""), "w", null);
                    }} >
                    <IoIosTrash size={18} color="#fff" />
                  </div>
                ) : null}

              </div>
            </div>
          </div>
          {itemSelect ?
            <div className="flex flex-wrap w-full items-center mb-1">
              <TabContent type={0} title={"[#" + itemSelect.No + "] " + itemSelect.Name} params={{
                opentab: false, bgstyle1: "", bgstyle2: "",
                bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: ""
              }}
                Content={
                  <div className="flex flex-wrap items-center w-full px-1 max-md:w-screen max-md:pr-0 py-2 border border-t-0 border-blue-200">
                    {
                      GetDetailItem(itemSelect)
                    }
                  </div>
                }
              />
            </div>
            : <></>}
          {/* Danh mục quy cách --*/}
          {itemSelect ?
            <div className="flex flex-wrap w-full items-center mb-1">
              <TabContent type={0} title={"Quy cách - ĐVT"} params={{ opentab: true, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                Content={
                  <div className="flex flex-wrap items-center w-full p-1 max-md:w-screen max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200">
                    <ItemUnitofMeasure parentRow={itemSelect} ItemNo={itemSelect.No} />
                  </div>
                }
              />
            </div>
            : <></>}
          {/* Danh mục giá bán */}
          {itemSelect ?
            <div className="flex flex-wrap w-full items-center mb-1">
              <TabContent type={0} title={"Giá bán"} params={{ opentab: true, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                Content={
                  <div className="flex flex-wrap items-center w-full p-1 max-md:w-screen max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200">
                    <SalesPrice parentRow={itemSelect} ItemNo={itemSelect.No} />
                  </div>
                }
              />
            </div>
            : <></>}
        </div>
        : null}
      {showModal === true ? (
        <>
          <div className="modal" id="md1">
            <div className="modaldiv2">{ReturnModal()}</div>
          </div>
          <div className="opacity-30 fixed inset-0 z-40 bg-black"></div>
        </>
      ) : null}
      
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
        <div className="opacity-30 fixed inset-0 z-40 bg-black"></div> && showNotic === false
      </>
    ) : null} */}
      {loading === true && showModal === false  ? (
        <Loading />
      ) : null}
    </div>
  );
}
