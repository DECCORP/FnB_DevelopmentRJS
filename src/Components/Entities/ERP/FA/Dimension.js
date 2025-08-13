import { useEffect, useState } from "react";
import { debounce,  parseInt } from "lodash";
// import Loading2 from "../../../Assets/Loading2.gif";
//import { VscLaw } from "react-icons/vsc";
//import axios from "axios";
// import * as Icons from "react-icons/bs";
// import * as IconsFa from "react-icons/fa6";
// import * as IconsMd from "react-icons/md";
// import * as IconsRi from "react-icons/ri";
//import * as IconsTi from "react-icons/tfi";
import { GrClose } from "react-icons/gr";
// import {  IoMdCheckbox } from "react-icons/io";
import AccessData from "../../../../AccessData/AccessData";
// import moment from "moment";
// import {  Select } from "antd";
import {
  Checkbox,
  Input,
  Label,
  Loading,
  //Loading,
  //Modal,
  Notic,
  SelectList,
} from "../../../../Components/Common";
import InputContainer, {
  //InputContainerDetail,
} from "../../../Container/InputContainer";

import { strSQLDimensionGroup, strSQLTableID, strSQLUnitMeasures, strSQLCheckValueDimensionValue } from "../../../../SQLQueries/DimensionQueries";
import GetDetailDimension from "../../../Features/Dimension/GetDetailDimension";

import AddNewRowDV, { UpdateRowDV, DeleteRowDV } from "../../../Features/Dimension/CRUDDimensionValue";

import TabContent from "../../../Views/TabContent/TabContent";
import HeaderPage from "../../../Views/Menu/HeaderPage";
import Pagination from "../../../Views/Pagination/Pagination";
import Button from "../../../Views/Button/Button";
import { TfiFilter } from "react-icons/tfi";
import InputSearchList from "../../../Views/RowInput/InputSearchList";
import { BsArrowClockwise, BsInfo, BsSearch } from "react-icons/bs";
import { TableAutomatic } from "../../../Common/TableAutomatic";
export default function Dimension(props) {
  const codemenu = props.codemenu;
  const scrname = props.scrname;
  const [UserRoles] = useState(props.data.UserRoles);
  const [MenuRoles, setMenuRoles] = useState([]);
  const [idsql] = useState(props.data.tb[0].id);
  const [pwsql] = useState(props.data.tb[0].pw);
  const [PageRecord] = useState(props.data.tb[0].PageRecord);
  // const [userID] = useState(props.data.tb[0].UserID);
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
  const [notic, setNotic] = useState(null);
  //Data addnew
  // const [Open, setOpen] = useState("");
  // const [Open2, setOpen2] = useState("");

  const initDimension = {
    Code: "",
    Name: "",
    DimensionGroup: "",
    TableID: 0,
    Description: "",
    Blocked: 0,
    RowID: 0,
  };
  const [tbDimension, setTBDimension] = useState(initDimension);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTBDimension((pre) => ({
      ...pre,
      [name]: value,
    }));
  };
  const handleSelect = (name, value) => {
    setTBDimension((pre) => ({
      ...pre,
      [name]: value,
    }));
  };
  const handleCheckbox = (name) => {
    setTBDimension((pre) => ({
      ...pre,
      [name]: pre[name] === 1 ? 0 : 1,
    }));
  };



  //Parameter

  // const [FFItemGroup1, setFFItemGroup1] = useState(0);
  // const [ListFFItemGroup1, setListFFItemGroup1] = useState([]);

  // const [FFTTHH, setFFTTHH] = useState(0);
  // const [ListFFTTHH, setListFFTTHH] = useState([]);

  // //Alert useState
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

  // //Other useState
  // const [SOLColumn, setSOLColumn] = useState([]);
  //const [srcOrder] = useState(props.data.srcOrder[0]);
  const [pageRow] = useState(1);
  //const [URLAPI] = useState(props.data.URLAPI[0]);
  //const [URLAPI] = useState(AccessData.getURLAPI());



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
  // const getListFFTTHH = async () => {
  //   setLoading(true);
  //   let strSQL = " ";
  //   strSQL +=
  //     " SELECT e.[Code], e.[Description] FROM [DataIntLookup] e where e.[Type] = 48 and e.[YourReference] = 'TTHH' ORDER BY e.[Code] ";
  //   let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
  //   if (h) {
  //     let p = h.value[0];
  //     if (p) {
  //       const ListData = p.map((item) => ({
  //         label: item.Code + "." + item.Description,
  //         value: item.Code,
  //       }));
  //       setListFFTTHH(ListData);
  //     }
  //   }
  //   setLoading(false);
  // };
  const OpenModal = (type, title, content, typeW, item) => {
    setShowModal(true);
    setTypeModal(type);
    setTitleModal(title);
    setContentModal(content);
    setTypeWModal(typeW.toLowerCase());
    if (type === 1) {
      setTBDimension(initDimension)
      // setOpen(false);
      // setOpen2(false);
      (async () => { })();
    } else if (type === 2 || type === 22) {
      setTBDimension(item)
      // setOpen(false);
      // setOpen2(false);
      (async () => { })();
    } else if (type === 500) {
      (async () => {
        // await getListFFItemGroup1();
        // await getListFFTTHH();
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
          <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
            <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
            <button className="btnCloseModal"
              onClick={() => { CloseModal(); ResetValueColumn(); }}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
            </button>
          </div>
          <div className="relative flex min-h-12 max-h-[calc(100vh-120px)] overflow-x-auto py-3 items-center justify-start w-[800px] max-[799px]:w-screen flex-wrap pl-1 pr-2">
            <InputContainer><div className='divtitle2'>
              <Label required name='Mã:' />
            </div>
              <div className='w-3/4 max-[450px]:w-full border-[#d6d6d6] border rounded-md'>
                <Input id='Code' name='Code' value={tbDimension.Code} onChange={handleChange} />
              </div>
            </InputContainer>
            <InputContainer><div className='divtitle2'><Label name='Tên:' /></div><div className='w-3/4 max-[450px]:w-full border-[#d6d6d6] border rounded-md'>
              <Input id='Name' name='Name' value={tbDimension.Name} onChange={handleChange} /></div></InputContainer>
            <InputContainer><div className='divtitle2'><Label name='Nhóm Mã Phân Tích:' /> </div> <div className='w-3/4 max-[450px]:w-full'>
              <SelectList allowClear={true} value={tbDimension.DimensionGroup} name='DimensionGroup' onChange={handleSelect} loading={setLoading} idsql={idsql} pwsql={pwsql} strSQL={strSQLDimensionGroup} /> </div> </InputContainer>
            <InputContainer><div className='divtitle2'><Label name='Cách Lấy GT MPT:' /> </div> <div className='w-3/4 max-[450px]:w-full'>
              <SelectList value={tbDimension.TableID} name='TableID' loading={setLoading} onChange={handleSelect} idsql={idsql} pwsql={pwsql} strSQL={strSQLTableID} /> </div> </InputContainer>
            <InputContainer><div className='divtitle2'><Label name='Diễn Giải:' /></div><div className='w-3/4 max-[450px]:w-full border-[#d6d6d6] border rounded-md'>
              <Input id='Description' name='Description' value={tbDimension.Description} onChange={handleChange} /></div></InputContainer>
            <InputContainer>
              <div className="divtitle2">
                <Label name="Bị Khóa:" />
              </div>
              <div className="w-3/4 max-[450px]:w-full border-[#d6d6d6] border rounded-md py-1">
                <Checkbox value={tbDimension.Blocked} onChange={() => handleCheckbox("Blocked")}
                />
              </div>
            </InputContainer>
          </div>
          <div className="footerModal">
            {parseInt(tbDimension.RowID) < 1 && typeModal === 1 ? (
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
            {parseInt(tbDimension.RowID) > 0 && typeModal === 2 ? (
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
                setTBDimension(initDimension);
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
              <BsSearch size={16} color="#fff" className="mr-1" />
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
      setTBDimension(itemSelect)
      await GetListItem(1, strSQLUnitMeasures(itemSelect.Code), listDimensionValue);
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
  //             ? "bg-[#ff0000]"
  //             : typeWNotic === "w"
  //               ? "bg-[#fab237]"
  //               : typeWNotic === "s"
  //                 ? "bg-[#02ad24]"
  //                 : null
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
  const [textSearch, setTextSearch] = useState("");
  const [itemSelect, setItemSelect] = useState([]);

  //Unit Measure


  const initDimensionValue = {
    Code: "",
    Name: "",
    DimensionValueType: 0,
    Totaling: "",
    Blocked: 0,
    Indentation: 0,
    DimensionCode: "",

  }

  const [listDimensionValue, setListDimensionValue] = useState({
    listItem: [],
    listItemFilter: [],
    PageF: 1,
    frRecord: 0,
    toRecord: 0,
    listRecord: 0,
    textSearch: "",
  })
  const [itemSelectDV, setItemSelectDV] = useState([]);
  const ResetValueColumnDV = () => {
    setItemSelectDV([]);
  }
  //Sale Price
  // const initSalePrice = {
  //   ItemNo: "",
  //   UnitofMeasureCode: "",
  //   SalesType: 0,
  //   SalesCode: "",
  //   UnitPrice: 0,
  //   StartingDate: moment(new Date('06/01/2016')).format("yyyy-MM-DD"),
  //   EndingDate: moment(new Date('12/31/2030')).format("yyyy-MM-DD"),
  //   LotNo: "",
  //   VendorNo: "",
  //   LastDateModified: moment(new Date()).format("yyyy-MM-DD"),
  //   LoginID: userID,
  // }
  // const dataSP = Object.keys(initSalePrice);
  // const columnTableSP = [
  //   "[Item No_]",
  //   "[Unit of Measure Code]",
  //   "[Sales Type]",
  //   "[Sales Code]",
  //   "[Unit Price]",
  //   "[Starting Date]",
  //   "[Ending Date]",
  //   "[Lot No_]",
  //   "[Vendor No_]",
  //   "[Last Date Modified]",
  //   "[LoginID]",
  // ]
  // const listTypeOfSP = [
  //   "" + typeof initSalePrice.ItemNo,
  //   "" + typeof initSalePrice.UnitofMeasureCode,
  //   "" + typeof initSalePrice.SalesType,
  //   "" + typeof initSalePrice.SalesCode,
  //   "" + typeof initSalePrice.UnitPrice,
  //   "" + typeof initSalePrice.StartingDate,
  //   "" + typeof initSalePrice.EndingDate,
  //   "" + typeof initSalePrice.LotNo,
  //   "" + typeof initSalePrice.VendorNo,
  //   "" + typeof initSalePrice.LastDateModified,
  //   "" + typeof initSalePrice.LoginID,

  // ]
  const [listSalePrice, setListSalePrice] = useState({
    listItem: [],
    listItemFilter: [],
    PageF: 1,
    frRecord: 0,
    toRecord: 0,
    ListRecord: 0,
    textSearch: "",
  })
  const [listValueEntry, setListValueEntry] = useState({
    listItem: [],
    listItemFilter: [],
    PageF: 1,
    frRecord: 0,
    toRecord: 0,
    ListRecord: 0,
    textSearch: "",
  });
  // const [itemSelectSP, setItemSelectSP] = useState([]);

  // const [listItemUM, setListItemUM] = useState([])
  // const ResetValueColumnSP = () => {
  //   setItemSelectSP([]);
  // }
  // const GetListItemUM = async (No) => {
  //   let h = await AccessData.GetDataTable(idsql, pwsql, strSQLListItemUMCode(No));
  //   if (h) {
  //     let list = h.value[0];
  //     setListItemUM(list);
  //   }
  // }
  const ResetValueColumn = () => {//
    setTBDimension(initDimension);
    if(Tabview==="g"){
            setItemSelect([]);
        }
  };
  const GetListDef = async (p) => {
    setLoading(true);
    setTextSearch("");
    let strSQL = `select d.[Description] [dTableID],c.[Code][Code],c.[Name][Name],c.[Code Caption][CodeCaption],c.[Filter Caption][FilterCaption],c.[Description][Description],c.[Blocked][Blocked],c.[Consolidation Code][ConsolidationCode],
    c.[Map-to IC Dimension Code][MaptoICDimensionCode],c.[ExtCode][ExtCode],c.[ExtDim][ExtDim],c.[ExtTotaling][ExtTotaling],c.[Starting Date][StartingDate],c.[Ending Date][EndingDate],c.[Table ID][TableID],c.[Dimension Group][DimensionGroup],c.[RowID][RowID]
    FROM [Dimension] c
    LEFT JOIN [DataIntLookup] d ON c.[Table ID] = d.[Code] and d.[Type] =64 AND d.[YourReference] = 'tableID' 
    ORDER BY c.[Code];`;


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
  const ReloadDataSelected = async (docno) => {
    setLoading(true);
    setItemSelect(null);
    let strSQL = `select d.[Description] [dTableID],c.[Code][Code],c.[Name][Name],c.[Code Caption][CodeCaption],c.[Filter Caption][FilterCaption],c.[Description][Description],c.[Blocked][Blocked],c.[Consolidation Code][ConsolidationCode],
    c.[Map-to IC Dimension Code][MaptoICDimensionCode],c.[ExtCode][ExtCode],c.[ExtDim][ExtDim],c.[ExtTotaling][ExtTotaling],c.[Starting Date][StartingDate],c.[Ending Date][EndingDate],c.[Table ID][TableID],c.[Dimension Group][DimensionGroup],c.[RowID][RowID]
    FROM [Dimension] c
    LEFT JOIN [DataIntLookup] d ON c.[Table ID] = d.[Code] and d.[Type] =64 AND d.[YourReference] = 'tableID' 
    WHERE c.[Code] =N'${docno}';   
    `;
    let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);      
    if(h){
        let list = h.value[0];
        if (list) {             
            let item = list[0]; 
            setItemSelect(item);
        }
    }
    setLoading(false);
}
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
  // const searchListDef2 = (text) => {
  //   setTextSearch(text);
  //   let fp = PageF - 1;
  //   if (text) {
  //     const newData = listDef.filter((item) => {
  //       let te = ";";
  //       Object.keys(item).map((x) => {
  //         te += item[x] + ";";
  //       });
  //       te = te.toString().toLowerCase();
  //       const textData = text.replaceAll("%", ".*").toLowerCase();
  //       let regex = new RegExp(textData);
  //       return regex.test(te) === true;
  //     });
  //     setListDefFilter(newData);
  //     setListRecord(newData.length);
  //     setFrRecord(parseInt(fp * PageRecord + 1));
  //     let tr = parseInt(PageRecord * PageF);
  //     if (tr > newData.length) {
  //       tr = newData.length;
  //     }
  //     setToRecord(tr);
  //   } else {
  //     setListDefFilter(listDef);
  //     setListRecord(listDef.length);
  //     setFrRecord(parseInt(fp * PageRecord + 1));
  //     let tr = parseInt(PageRecord * PageF);
  //     if (tr > listDef.length) {
  //       tr = listDef.length;
  //     }
  //     setToRecord(tr);
  //   }
  // };

  const AddNewRow = async () => {
    setLoading(true);
    let check = true;
    let Error = "";
    let CheckResult = listDef.filter((item) => {
      return item.Code === tbDimension.Code;
    });
    if (CheckResult.length > 0) {
      check = false;
      Error += "Mã " + tbDimension.Code + " đã tồn tại!!!.\r\n ";
    }
    if (tbDimension.Code.length < 1) {
      check = false;
      Error += "Mã bắt buộc nhập!!!.\r\n";
    }
    if (AccessData.CheckValidString(tbDimension.Code) !== true) {
      check = false;
      Error += "Mã " + tbDimension.Code + " không đúng!!!.\r\n";
    }
    if (check === false) {
      setLoading(false);
      setNotic({
        result: "error",
        message: Error,
      });
      return
    } else {
      //setStrErr("");
      let strcolin = "[Code],[Name],[Dimension Group],[Table ID],[Description],[Blocked]";
      let H = await AccessData.GetListColumnTableDatabase(
        idsql,
        pwsql,
        "Dimension",
        strcolin
      );
      if (H) {
        let strSql = H.value[0];
        strSql = strSql.replaceAll('_0Code0_', AccessData.IsDBNULL(tbDimension.Code, ''));
        strSql = strSql.replaceAll('_0Name0_', AccessData.IsDBNULL(tbDimension.Name, ''));
        strSql = strSql.replaceAll('_0Dimension Group0_', AccessData.IsDBNULL(tbDimension.DimensionGroup, ''));
        strSql = strSql.replaceAll('_0Table ID0_', AccessData.IsDBNULL(tbDimension.TableID, 0));
        strSql = strSql.replaceAll('_0Description0_', AccessData.IsDBNULL(tbDimension.Description, ''));
        strSql = strSql.replaceAll('_0Blocked0_', AccessData.IsDBNULL(tbDimension.Blocked, 0));
        //console.log(strSql)
        // let so = await AccessData.GenerateOrderNo(
        //   idsql,
        //   pwsql,
        //   "Item",
        //   `and [Code] = '${BHItem.No}'`
        // );

        let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
        if (pC.value[0].toString() === "success") {
         
          ResetValueColumn();
          setNotic({
            result: "success",
            message: "Tạo mới mã " + tbDimension.Code + " thành công!!!"
          });
          setTabview("d");
          await GetListDef(pageRow);
          await ReloadDataSelected(AccessData.IsDBNULL(tbDimension.Code, ''));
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
  }

  const UpdateRow = async () => {
    setLoading(true);
    let check = true;
    let Error = "";
    let CheckResult = listDef.filter((item) => {
      return item.Code === tbDimension.Code && parseInt(item.RowID) !== parseInt(tbDimension.RowID);
    });
    if (CheckResult.length > 0) {
      check = false;
      Error += "Mã " + tbDimension.Code + " đã tồn tại!!!.\r\n ";
    }
    if (tbDimension.Code.length < 1) {
      check = false;
      Error += "Mã bắt buộc nhập!!!.\r\n";
    }
    if (AccessData.CheckValidString(tbDimension.Code) !== true) {
      check = false;
      Error += "Mã " + tbDimension.Code + " không đúng!!!.\r\n";
    }
    if (check === false) {
      setLoading(false);
      setNotic({
        result: "error",
        message: Error
      })
      return
    } else {

      let strSql = `UPDATE [Dimension] set 
      [Code] = N'${AccessData.IsDBNULL(tbDimension.Code, "")}',
      [Name] = N'${AccessData.IsDBNULL(tbDimension.Name, "")}',
      [Dimension Group] = N'${AccessData.IsDBNULL(tbDimension.DimensionGroup, "")}',
      [Table ID] = ${AccessData.IsDBNULL(tbDimension.TableID, 0)},
      [Description] = N'${AccessData.IsDBNULL(tbDimension.Description, "")}',
      [Blocked] = ${AccessData.IsDBNULL(tbDimension.Blocked, 0)}
      WHERE [RowID] = ${tbDimension.RowID};`;
      let pC = await AccessData.SetDatabase(idsql, idsql, strSql);
      if (pC.value[0].toString() === "success") {
        CloseModal();
        ResetValueColumn();
        setNotic({
          result: "success",
          message: "Bạn đã cập nhật " +
            tbDimension.Code.toString() +
            " - " +
            tbDimension.Name.toString() +
            " thành công!!!\r\n"
        })
        await GetListDef(PageF);
        await ReloadDataSelected(AccessData.IsDBNULL(tbDimension.Code, ""));
      } else {
        console.log(pC.value[0].toString());
        setNotic({
          result: "error",
          message: "Lỗi không thể cập nhật??? " + pC.value[0].toString()
        })
      }
    }
    setLoading(false);
  };

  const Delete = async () => {
    setLoading(true);
    let check = true;
    let error = "";
    let checkValueEntry = await AccessData.GetDataTable(idsql, pwsql, strSQLCheckValueDimensionValue(itemSelect.Code));

    if (checkValueEntry.value[0].length > 0) {
      check = false;
      error += `Mã Phân tích ${itemSelect.Code} - ${itemSelect.Name} đã có giá trị không thể xóa!`;
    }
    //console.log(check + "-" + error)
    if (check === false) {
      setLoading(false)
      setNotic({
        result: "error",
        message: error,
      });
      return;
    } else {
      let strSqlDeleteItem = `DELETE FROM [Dimension] WHERE [RowID] =${AccessData.IsDBNULL(itemSelect.RowID, 0)};`;

      //console.log(strSqlDeleteItem)
      let pC = await AccessData.SetDatabase(idsql, pwsql, strSqlDeleteItem);
      if (pC.value[0].toString() === "success") {
        setNotic({
          result: "success",
          message: "Bạn đã xóa " +
            AccessData.IsDBNULL(itemSelect.Code, "") +
            " - " +
            AccessData.IsDBNULL(itemSelect.Name, "") +
            " thành công!!!",
        });
        await GetListDef(PageF);
        CloseModal();
        ResetValueColumn();
        setTabview("g");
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
  const GetListItem = async (p, sql, nameTable) => {
    setLoading(true);

    let h = await AccessData.GetDataTable(idsql, pwsql, sql)

    if (h) {
      let list = h.value[0];
      let fp = 0;
      if (p <= 1) { fp = 0; nameTable.PageF = 1; } else { fp = p - 1; nameTable.PageF = p; }
      let list2 = list.filter((item, i) => (i >= fp * PageRecord && i < PageRecord * p));
      nameTable.listItem = list;
      nameTable.listItemFilter = list2;
      nameTable.listRecord = list.length;
      nameTable.frRecord = parseInt((fp * PageRecord) + 1);
      let tr = parseInt(PageRecord * p);
      if (tr > list.length) { tr = list.length; }
      nameTable.toRecord = tr;
    }
    setLoading(false);
  };
  const NextPreviousListItem = (p, nameTable) => {
    setLoading(true);
    let fp = p - 1;
    if (PageRecord * p > nameTable.listItem.length) {
      fp = Math.ceil((nameTable.listItem.length / PageRecord)) - 1;
      p = nameTable.listItem.length / PageRecord;
    }
    if (fp < 0) {
      fp = 0;
      p = 1;
    }
    nameTable.PageF = p;
    let list2 = nameTable.listItem.filter((item, i) => (i >= fp * PageRecord && i < PageRecord * p));
    nameTable.listItemFilter = list2;
    nameTable.frRecord = parseInt((fp * PageRecord) + 1);
    let tr = parseInt(PageRecord * p);
    if (tr > nameTable.listItem.length) { tr = nameTable.listItem.length; }
    nameTable.toRecord = tr;
    setLoading(false);
  }
  const searchListItem = (text, nameTable) => {
    nameTable.textSearch = text;
    let fp = nameTable.PageF - 1;
    if (text) {
      const newData = nameTable.listItem.filter((item) => {
        let te = ';';
        Object.keys(item).map(x => {
          te += item[x] + ";";
        });
        te = te.toString().toLowerCase();
        const textData = text.replaceAll('%', '.*').toLowerCase();
        let regex = new RegExp(textData);
        return regex.test(te) === true;
      });
      nameTable.listItemFilter = newData;
      nameTable.listRecord = newData.length;
      nameTable.frRecord = parseInt((fp * PageRecord) + 1);
      let tr = parseInt(PageRecord * nameTable.PageF);
      if (tr > newData.length) { tr = newData.length; }
      nameTable.toRecord = tr;
    } else {
      nameTable.listItemFilter = nameTable.listItem;
      nameTable.listRecord = nameTable.listItem.length;
      nameTable.frRecord = parseInt((fp * PageRecord) + 1);
      let tr = parseInt(PageRecord * nameTable.PageF);
      if (tr > nameTable.listItem.length) { tr = nameTable.listItem.length; }
      nameTable.toRecord = tr;
    }
    if (nameTable === listDimensionValue) {
      setListDimensionValue((pre) => ({
        ...pre,
        [textSearch]: text,
      }));
    }
    if (nameTable === listSalePrice) {
      setListSalePrice((pre) => ({
        ...pre,
        [textSearch]: text,
      }));
    }
    if (nameTable === listValueEntry) {
      setListValueEntry((pre) => ({
        ...pre,
        [textSearch]: text,
      }));
    }
  }
  const ClickRow = async (item, t) => {
    if (Tabview === "g") {
      if (itemSelect === item) {
        setItemSelect([]);
      } else {
        setItemSelect(item);
      }
    }

    else if (Tabview === "d") {
      if (t === 1) {
        if (itemSelectDV === item) setItemSelectDV([]);
        else setItemSelectDV(item);
      }

    }
  };
  const HandlerPagination = (p,itemlist,type) => {
    if(type===0){
        NextPreviousList(p);
    } else if(type===0){
      NextPreviousListItem(p,itemlist);
  } 
}
const ClickRowDV = async (item, t) => {
    if (Tabview === "d") {
      if (itemSelectDV === item) {
        setItemSelectDV([]);
      } else {
        setItemSelectDV(item);
      }
    }
  };

  const OpenModalEdit = async () => {
    OpenModal(2, "Chỉnh sửa dữ liệu #" +AccessData.IsDBNULL(itemSelect.Code, ""), "", "", itemSelect);
  }
  const OpenModalDelete = async () => {
    OpenModal(104, "Warning", "Bạn chắc chắn muốn xóa dữ liệu???\r\n " + AccessData.IsDBNULL(itemSelect.Code, "") + " - " + AccessData.IsDBNULL(itemSelect.Name, ""), "w", null);
  }
  const OpenModalAdd = async () => {
    OpenModal(1, "Thêm mới dữ liệu", "", '', null);
  }
  const RollBackMainPage = async () =>{
    //await GetListDef(PageF);
    setTabview("g"); 
    ResetValueColumn();
    setItemSelect([]);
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
        {/* <Icons.BsArrowLeft className="self-center mr-2" size={16} onClick={() => { props.handler('', -1) }} />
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
            <Button type={4} {...props} item={null} hide={false} HandleButtonClick={OpenModalAdd} params={{}} />        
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
              <InputSearchList type={0} listDef={listDef} setListDefFilter={setListDefFilter} PageF={PageF}
                setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
              <div className="divbtnFilterH bg-[#fff]" title="Lọc dữ liệu" onClick={() => { OpenModal(500, "Lọc dữ liệu", "Lọc dữ liệu", "", null); }} >
                  <TfiFilter size={16} color="#000" />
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
                FixColumn={0}
                ArrayColumn={{
                  Title: ['Mã','Tên','Nhóm MPT','Cách lấy giá trị MPT','Diễn giải','Khóa'],
                  Column: ['Code','Name','DimensionGroup','dTableID','Description','Blocked'],
                  ColumnType: ['','','','','','checkbox|1'],
                  ColumnClass: ['','','','','',''],
                  ColumnFormat: ['','','','','',''],
                  ReturnSumColumn: ['','','','','',''],
                  ColumnLookup: [],
                  ListLookup: []
                }}
                ArrayStyleRow={{
                  Column: ['Blocked'],
                  Logic: ['='],
                  ValueLogic: [1],
                  Style: ['trDeleted']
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
      {Tabview === "d" && itemSelect ? (
          <div className='flex flex-wrap content-start bg-[#fff] min-h-[600px] overflow-x-hidden py-1 px-1'>
            <div className="flex flex-wrap w-screen items-center cursor-pointer py-2">
              <div className='flex flex-wrap w-3/12'>
                <Button type={9} {...props} item={null} hide={false} HandleButtonClick={RollBackMainPage} params={{}} />

                <div className="flex w-5 max-[599px]:w-0"></div>
              {parseInt(itemSelect.RowID) > 0  ? (
                <Button type={2} {...props} item={itemSelect} hide={false} HandleButtonClick={OpenModalEdit} params={{}} />
              ) : (<></>)}
              {parseInt(itemSelect.RowID) ? (
                <Button type={3} {...props} item={itemSelect} hide={false} HandleButtonClick={OpenModalDelete} params={{}} />
              ) : (<></>)}
              </div>
            </div>
            <div className="flex flex-wrap w-full items-center mb-1">
              <TabContent type={0} title={"Mã phân tích"} params={{ opentab: true, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                Content={
                  <div className="flex flex-wrap items-center w-full p-1 max-md:w-screen max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200">
                    {
                      <GetDetailDimension tbDimension={itemSelect} idsql={idsql} pwsql={pwsql} />
                    }
                  </div>
                }
              />
            </div>
            
            <div className="flex flex-wrap w-full items-center mb-1">
              <TabContent type={0} title={"Giá trị"} params={{ opentab: true, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                Content={
                  <div className="flex flex-wrap items-center w-full p-1 max-md:w-screen max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200">
                    <div className="flex flex-wrap w-screen items-center cursor-pointer py-1">
                      {/* <div className='divbutonH bg-[#0F3ED5]' title='Reload dữ liệu'
                        onClick={debounce(() => { GetListItem(1, strSQLUnitMeasures(itemSelect.Code), listDimensionValue); }, 500)}
                      >
                        <Icons.BsArrowClockwise size={18} color='#fff' />
                      </div> */}
                      {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1) ? (
                        <AddNewRowDV
                          idsql={idsql}
                          pwsql={pwsql}
                          initDimensionValue={initDimensionValue}
                          //columnTable={columnTableUM}
                          //data={dataUM}
                          //listTypeOfUM={listTypeOfUM}
                          GetListItem={() => { GetListItem(1, strSQLUnitMeasures(itemSelect.Code), listDimensionValue) }}
                          PageF={listDimensionValue.PageF}
                          Code={itemSelect.Code}
                          setNotic={setNotic}
                          listDimensionValue={listDimensionValue.listItem}
                        />

                      ) : (null)}
                      {parseInt(itemSelectDV.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                        <UpdateRowDV
                          idsql={idsql}
                          pwsql={pwsql}
                          initDimensionValue={itemSelectDV}
                          ResetValueColumnDV={ResetValueColumnDV}
                          //columnTable={columnTableUM}
                          //data={dataUM}
                          //listTypeOfUM={listTypeOfUM}
                          GetListItem={() => { GetListItem(1, strSQLUnitMeasures(itemSelect.Code), listDimensionValue) }}
                          PageF={listDimensionValue.PageF}
                          setNotic={setNotic}
                          listDimensionValue={listDimensionValue.listItem}
                        />

                      ) : (null)}
                      {parseInt(itemSelectDV.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1) ? (
                        <DeleteRowDV
                          itemSelectUM={itemSelectDV}
                          idsql={idsql}
                          pwsql={pwsql}
                          GetListItem={() => { GetListItem(1, strSQLUnitMeasures(itemSelect.Code), listDimensionValue) }}
                          ResetValueColumnDV={ResetValueColumnDV}
                          PageF={listDimensionValue.PageF}
                          setNotic={setNotic}
                        />
                      ) : (null)}
                      {/* {parseInt(itemSelectDV.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                        <ReadRowDV tbDimensionValue={itemSelectDV} idsql={idsql} pwsql={pwsql} />
                      ) : (null)} */}
                      <div className='flex ml-auto'>
                        <div className='divSearchH2'>
                          <input type="text" id="txtsearch" value={listDimensionValue.textSearch} onChange={(e) => { searchListItem(e.target.value, listDimensionValue) }} className="h-7 text-[#000] block flex-1 min-w-0 w-full text-[13px] outline-0" placeholder="Search here..." />
                        </div>
                      </div>
                    </div>
                    <div className="h-[300px] w-screen overflow-auto pb-1">
                      <TableAutomatic
                        List={listDimensionValue}
                        ListFilter={listDimensionValue.listItemFilter}
                        ClickRow={ClickRowDV}
                        RowSelect={itemSelectDV}
                        ColumnKey={"RowID"}
                        SumColumn={false}
                        indexCol={true}
                        FixColumn={0}
                        ArrayColumn={{
                          Title: ['Mã', 'Tên', 'Loại giá trị MPT', 'Tổng', 'Khóa','Căn lề','Mã phân tích'],
                          Column: ['Code', 'Name', 'dDimensionValueType', 'Totaling', 'Blocked', 'Indentation','DimensionCode'],
                          ColumnType: ['', '', '', '', '', 'checkbox|1', ''],
                          ColumnClass: ['', '', '', '', '', '', ''],
                          ColumnFormat: ['', '', '', '', '', '', ''],
                          ReturnSumColumn: ['', '', '', '', '', '', ''],
                          ColumnLookup: [],
                          ListLookup: []
                        }}
                        ArrayStyleRow={{
                          Column: ['Blocked'],
                          Logic: ['='],
                          ValueLogic: [1],
                          Style: ['trDeleted']
                        }}
                      />
                    </div>
                    <div className="flex flex-wrap w-screen items-center py-1">
                      <div className='flex ml-auto'>
                        <Pagination type={0} HandlerPagination={HandlerPagination} listpage={{ Listtype: 1, List: listDimensionValue, ListRecord: listDimensionValue.listRecord, frRecord: listDimensionValue.frRecord, toRecord: listDimensionValue.toRecord, PageF: listDimensionValue.PageF }} params={{ bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "" }} />
                      </div>
                    </div>
                  </div>
                }
              />
            </div>

          </div>
      ) : null}
      {showModal === true  ? (
        <>
          <div className="modal py-2" id="md1">
            <div className="modaldiv2">
              {ReturnModal()}
            </div>
          </div>
          <div className="opacity-30 fixed inset-0 z-40 bg-black"></div>
        </>
      ) : null}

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
      {loading === true && showModal === false ? (
        <Loading />
      ) : null}
    </div>
  );
}
