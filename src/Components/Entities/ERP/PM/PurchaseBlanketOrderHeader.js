import { useEffect, useState } from "react";
import { debounce, parseInt } from "lodash";
import { MdOutlineCheckBox, MdOutlineCheckBoxOutlineBlank } from 'react-icons/md';
import { BsArrowClockwise, BsInfo, BsSearch } from 'react-icons/bs';
import { TfiFilter } from 'react-icons/tfi';
import { FaPlus } from "react-icons/fa";
import { GrClose } from "react-icons/gr";
import { IoIosTrash } from "react-icons/io";
import AccessData from "../../../../AccessData/AccessData";
import moment from "moment";
// import { Descriptions, Select, message } from "antd";
import {
  //Checkbox,
  Input,
  Label,
  Loading,
  // Loading,
  // Modal,
  Notic,
  SelectList,
} from "../../../Common";
import InputContainer, {
  //InputContainerDetail,
} from "../../../Container/InputContainer";
import {
  // strSQLClasses,
  // strSQLInventoryPostingGroup,
  // strSQLItemCategory,
  // strSQLItemGroup1,
  // strSQLItemGroup3,
  // strSQLItemGroup4,
  // strSQLItemGroup5,
  // strSQLItemGroup7,
  // strSQLItemSubGroup1,
  // strSQLManufacturer,
  // strSQLNo,
  // strSQLProductGroupCode,
  strSQLSalePrice,
  //strSQLSales,
  //strSQLStatus,
  strSQLUnitMeasures,
  //strSQLVATProductPostingGroup,
  //strSQLVendor,
  strSQLListItemUMCode,
  strSQLValueEntry,
  strSQLCheckValueEntry,
} from "../../../../SQLQueries/BHItemQueries";
import { strSQLCurrency, strSQLPaymentTerm, strSQLStatus, strSQLVendor } from "../../../../SQLQueries/PurchaseBlanketOrderHeaderQueries";
import GetDetailItem from "../../../Features/BHItemSub/GetDetailBHItem";
import Pagination from "../../../Views/Pagination/Pagination";
import TabContent from "../../../Views/TabContent/TabContent";
import HeaderPage from "../../../Views/Menu/HeaderPage";
import Button from "../../../Views/Button/Button";
import InputSearchList from "../../../Views/RowInput/InputSearchList";
import { RiEdit2Line } from "react-icons/ri";
export default function PurchaseBlanketOrderHeader(props) {
  const codemenu = props.codemenu;
  const scrname = props.scrname;
  const [UserRoles] = useState(props.data.UserRoles);
  const [MenuRoles, setMenuRoles] = useState([]);
  const [idsql] = useState(props.data.tb[0].id);
  const [pwsql] = useState(props.data.tb[0].pw);
  const [PageRecord] = useState(props.data.tb[0].PageRecord);
  const [userID] = useState(props.data.tb[0].UserID);
  //const [URLUploadFile] = useState(props.data.tb[0].PathFTPUpload);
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
  const initPBOH = {
    No: "",
    BuyfromVendorNo: "",
    //FieldVendorName: "",
    PostingDescription: "",
    StartingDate: moment(new Date()).format("yyyy-MM-DD"),
    EndingDate: moment(new Date()).format("yyyy-MM-DD"),
    PostingDate: moment(new Date()).format("yyyy-MM-DD"),
    DocumentDate: moment(new Date()).format("yyyy-MM-DD"),
    PaymentTermsCode: "",
    THC: 0,
    DueDate: moment(new Date()).format("yyyy-MM-DD"),
    CurrencyCode: "",
    CurrencyFactor: 0,
    Status: 0,
    RowID: 0,
  };
  const data = Object.keys(initPBOH);
  const [PBOH, setPBOH] = useState(initPBOH);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setPBOH((pre) => ({
      ...pre,
      [name]: value,
    }));
  };
  const handleChangeList = (name, value) => {
    setPBOH((pre) => ({
      ...pre,
      [name]: value,
    }));
  };
  // const handleCheckbox = (name) => {
  //   setPBOH((pre) => ({
  //     ...pre,
  //     [name]: pre[name] === 1 ? 0 : 1,
  //   }));
  // };

  const columnTable = [
    "[No_]",
    "[Buy-from Vendor No_]",
    //"[FieldVendorName]",
    "[Posting Description]",
    "[Starting Date]",
    "[Ending Date]",
    "[Posting Date]",
    "[Document Date]",
    "[Payment Terms Code]",
    "[THC]",
    "[Due Date]",
    "[Currency Code]",
    "[Currency Factor]",
    "[Status]",
  ];
  const listTypeOfPBOH = [
    "" + typeof initPBOH.No,
    "" + typeof initPBOH.BuyfromVendorNo,
    //"" + typeof initPBOH.FieldVendorName,
    "" + typeof initPBOH.PostingDescription,
    "" + typeof initPBOH.StartingDate,
    "" + typeof initPBOH.EndingDate,
    "" + typeof initPBOH.PostingDate,
    "" + typeof initPBOH.DocumentDate,
    "" + typeof initPBOH.PaymentTermsCode,
    "" + typeof initPBOH.THC,
    "" + typeof initPBOH.DueDate,
    "" + typeof initPBOH.CurrencyCode,
    "" + typeof initPBOH.CurrencyFactor,
    "" + typeof initPBOH.Status,
  ];
  const columnTableNoBracket = [
    "No_",
    "Buy-from Vendor No_",
    //"FieldVendorName",
    "Posting Description",
    "Starting Date",
    "Ending Date",
    "Posting Date",
    "Document Date",
    "Payment Terms Code",
    "THC",
    "Due Date",
    "Currency Code",
    "Currency Factor",
    "Status",
  ];

  //Parameter

  const [FFFromDate, setFFFromDate] = useState(moment(new Date()).format('yyyy-MM-DD'));
  const [FFTD, setFFTD] = useState(moment(new Date()).format('yyyy-MM-DD'));
  const [FFLoginID, setFFLoginID] = useState(userID);

  // const [FFTTHH, setFFTTHH] = useState(0);
  // const [ListFFTTHH, setListFFTTHH] = useState([]);
  // //Other useState
  // const [SOLColumn, setSOLColumn] = useState([]);
  //const [srcOrder] = useState(props.data.srcOrder[0]);
  const [pageRow] = useState(1);
  //const [URLAPI] = useState(props.data.URLAPI[0]);
  // const [URLAPI] = useState(AccessData.getURLAPI());



  //Function Parameter
  const OpenModal = (type, title, content, typeW, item) => {
    setShowModal(true);
    setTypeModal(type);
    setTitleModal(title);
    setContentModal(content);
    setTypeWModal(typeW.toLowerCase());
    if (type === 1) {
      setPBOH(initPBOH);
      // setOpen(false);
      // setOpen2(false);
      (async () => { })();
    } else if (type === 2 || type === 22) {
      setPBOH(item);
      // setOpen(false);
      // setOpen2(false);
      (async () => { })();
    } else if (type === 500) {
      (async () => {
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
                {/* <InputContainer>
                  <div className="w-1/4 pl-2">
                    <Label name="Nhóm Kho" required={true} />
                  </div>
                  <div className="w-3/4 border-[#d6d6d6] border-b-[1px]">
                    <SelectList
                      name="ItemGroup1"
                      defaultValue={PBOH.ItemGroup1}
                      onChange={handleChangeList}
                      loading={setLoading}
                      idsql={idsql}
                      pwsql={pwsql}
                      strSQL={strSQLItemGroup1}
                    ></SelectList>
                  </div>
                </InputContainer>
                <InputContainer>
                  <div className="w-1/4 pl-2">
                    <Label name="Nhóm Mã HH" required={true} />
                  </div>
                  <div className="w-3/4 border-[#d6d6d6] border-b-[1px]">
                    <SelectList
                      name="No"
                      defaultValue={PBOH.No}
                      onChange={handleChangeList}
                      loading={setLoading}
                      idsql={idsql}
                      pwsql={pwsql}
                      trigger={PBOH.ItemGroup1}
                      strSQL={strSQLNo(PBOH.ItemGroup1)}
                    ></SelectList>
                  </div>
                </InputContainer> */}
              </>
            )}
            <InputContainer><div className='w-1/4 pl-2'><Label name='Mua Từ NCC' /></div><div className='w-3/4 border-[#d6d6d6] border-b-[1px]'>
              <SelectList
                name="BuyfromVendorNo"
                defaultValue={PBOH.BuyfromVendorNo}
                onChange={handleChangeList}
                loading={setLoading}
                idsql={idsql}
                pwsql={pwsql}
                strSQL={strSQLVendor}
              ></SelectList>
            </div>
            </InputContainer>
            {/* <InputContainer><div className='w-1/4 pl-2'><Label name='Tên NCC' /></div><div className='w-3/4 border-[#d6d6d6] border-b-[1px]'><Input id='FieldVendorName' name='FieldVendorName' value={PBOH.FieldVendorName} onChange={handleChange} /></div></InputContainer> */}
            <InputContainer><div className='w-1/4 pl-2'><Label name='Tên CT Hậu Mãi' /></div><div className='w-3/4 border-[#d6d6d6] border-b-[1px]'><Input id='PostingDescription' name='PostingDescription' value={PBOH.PostingDescription} onChange={handleChange} /></div></InputContainer>
            <InputContainer><div className='w-1/4 pl-2'><Label name='Ngày Bắt Đầu' /></div><div className='w-3/4 border-[#d6d6d6] border-b-[1px]'><Input type='date' id='StartingDate' name='StartingDate' value={moment(PBOH.StartingDate).format('yyyy-MM-DD')} onChange={handleChange} /></div></InputContainer>
            <InputContainer><div className='w-1/4 pl-2'><Label name='Ngày Kết Thúc' /></div><div className='w-3/4 border-[#d6d6d6] border-b-[1px]'><Input type='date' id='EndingDate' name='EndingDate' value={moment(PBOH.EndingDate).format('yyyy-MM-DD')} onChange={handleChange} /></div></InputContainer>
            <InputContainer><div className='w-1/4 pl-2'><Label name='Ngày Lập' /></div><div className='w-3/4 border-[#d6d6d6] border-b-[1px]'><Input type='date' id='PostingDate' name='PostingDate' value={moment(PBOH.PostingDate).format('yyyy-MM-DD')} onChange={handleChange} /></div></InputContainer>
            <InputContainer><div className='w-1/4 pl-2'><Label name='Ngày Hợp Đồng' /></div><div className='w-3/4 border-[#d6d6d6] border-b-[1px]'><Input type='date' id='DocumentDate' name='DocumentDate' value={moment(PBOH.DocumentDate).format('yyyy-MM-DD')} onChange={handleChange} /></div></InputContainer>
            <InputContainer><div className='w-1/4 pl-2'><Label name='ĐK Thanh Toán' /></div><div className='w-3/4 border-[#d6d6d6] border-b-[1px]'>
              <SelectList
                name="PaymentTermsCode"
                defaultValue={PBOH.PaymentTermsCode}
                onChange={handleChangeList}
                loading={setLoading}
                idsql={idsql}
                pwsql={pwsql}
                strSQL={strSQLPaymentTerm}
              ></SelectList>
            </div></InputContainer>
            <InputContainer><div className='w-1/4 pl-2'><Label name='Hạn Mức Tín Dụng' /></div><div className='w-3/4 border-[#d6d6d6] border-b-[1px]'><Input type='number' id='THC' name='THC' value={PBOH.THC} onChange={handleChange} /></div></InputContainer>
            <InputContainer><div className='w-1/4 pl-2'><Label name='Ngày Tới Hạn' /></div><div className='w-3/4 border-[#d6d6d6] border-b-[1px]'><Input type='date' id='DueDate' name='DueDate' value={moment(PBOH.DueDate).format('yyyy-MM-DD')} onChange={handleChange} /></div></InputContainer>
            <InputContainer><div className='w-1/4 pl-2'><Label name='Mã tiền tệ' /></div><div className='w-3/4 border-[#d6d6d6] border-b-[1px]'>
              <SelectList
                name="CurrencyCode"
                defaultValue={PBOH.CurrencyCode}
                onChange={handleChangeList}
                loading={setLoading}
                idsql={idsql}
                pwsql={pwsql}
                strSQL={strSQLCurrency}
              ></SelectList>
            </div></InputContainer>
            <InputContainer><div className='w-1/4 pl-2'><Label name='Tỷ Giá' /></div><div className='w-3/4 border-[#d6d6d6] border-b-[1px]'><Input type='number' id='CurrencyFactor' name='CurrencyFactor' value={PBOH.CurrencyFactor} onChange={handleChange} /></div></InputContainer>
            <InputContainer><div className='w-1/4 pl-2'><Label name='Trạng thái' /></div><div className='w-3/4 border-[#d6d6d6] border-b-[1px]'>
              <SelectList
                name="Status"
                defaultValue={PBOH.Status}
                onChange={handleChangeList}
                loading={setLoading}
                idsql={idsql}
                pwsql={pwsql}
                strSQL={strSQLStatus}
              ></SelectList>
            </div></InputContainer>

            {/* <InputContainer>
              <div className="w-1/4 pl-2">
                <Label name="Thuốc Kê Đơn (Rx)" required={false} />
              </div>
              <div className="w-3/4 border-[#d6d6d6] border-b-[1px]">
                <Checkbox
                  value={PBOH.Type}
                  onChange={() => handleCheckbox("Type")}
                />
              </div>
            </InputContainer>
                       */}
          </div>
          <div className="footerModal">
            {parseInt(PBOH.RowID) < 1 && typeModal === 1 ? (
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
            {parseInt(PBOH.RowID) > 0 && typeModal === 2 ? (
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
                setPBOH(initPBOH);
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
                  Từ Ngày:
                </label>
              </div>
              <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                <div className="relative mt-auto">
                  <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline-full-name" type="date" value={FFFromDate} onChange={(e) => { setFFFromDate(e.target.value) }} />
                </div>
              </div>
            </div>
            <div className="md:flex md:items-center mb-4 w-80">
              <div className="md:w-1/3">
                <label className="block md:text-right mb-1 md:mb-0 pr-4 text-[13px]">
                  Đến Ngày:
                </label>
              </div>
              <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                <div className="relative mt-auto">
                  <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline-full-name" type="date" value={FFTD} onChange={(e) => { setFFTD(e.target.value) }} />
                </div>
              </div>
            </div>
            <div className="md:flex md:items-center mb-4 w-80">
              <div className="md:w-1/3">
                <label className="block md:text-right mb-1 md:mb-0 pr-4 text-[13px]">
                  Người Tạo:
                </label>
              </div>
              <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                <div className="relative mt-auto">
                  <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline-full-name" type="text" value={FFLoginID} onChange={(e) => { setFFLoginID(e.target.value) }} />
                </div>
              </div>
            </div>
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
      setPBOH(itemSelect);

      await GetListItem(1, strSQLUnitMeasures(itemSelect.No), listUnitMeasure);
      await GetListItem(1, strSQLSalePrice(itemSelect.No), listSalePrice);
      await GetListItem(1, strSQLValueEntry(itemSelect.No), listValueEntry);
      await GetListItemUM(itemSelect.No);
      // await GetListCPJ(1);

      setTabview("d");
    }

  };
  const [showNotic, setShowNotic] = useState(false);
  const [typeNotic, setTypeNotic] = useState(0);
  const [typeWNotic, setTypeWNotic] = useState("");
  const [titleNotic, setTitleNotic] = useState("");
  const [contentNotic, setContentNotic] = useState("");
  const OpenNotic = (type, title, content, typeW, item) => {
    setShowNotic(true);
    setTypeNotic(type);
    setTitleNotic(title);
    setContentNotic(content);
    setTypeWNotic(typeW);
  };
  const CloseNotic = () => {
    setShowNotic(false);
    setTypeNotic(0);
    setTitleNotic("");
    setContentNotic("");
    setTypeWNotic("");
  };
  const ReturnNotic = () => {
    if (typeNotic === 0) {
      return (
        <div className="modaldiv3">
          <div
            className={`headerModal ${typeWNotic === "e"
              ? "bg-[#ff0000]"
              : typeWNotic === "w"
                ? "bg-[#fab237]"
                : typeWNotic === "s"
                  ? "bg-[#02ad24]"
                  : null
              }`}
          >
            <h3
              className={`text-lg font-bold ${typeWNotic !== "" ? "text-[#fff]" : null
                }`}
            >
              {titleNotic}
            </h3>
            <button className="btnCloseModal" onClick={() => CloseNotic()}>
              {" "}
              <GrClose
                size={18}
                color={typeNotic !== "" ? "#fff" : "#787878"}
              />
            </button>
          </div>
          <div className="bodyModal">
            <p className="leading-relaxed text-wrap">{contentNotic}</p>
          </div>
          <div className="footerModal">
            <button
              className="text-red-500 background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
              type="button"
              onClick={() => CloseNotic()}
            >
              Close
            </button>
          </div>
        </div>
      );
    }
  };

  //useState
  const [InsertTable, setInsertTable] = useState([]);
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
  const initUnitMeasure = {
    ItemNo: "",
    Code: "",
    QtyperUnitofMeasure: 0,
    Description: "",
    Type: 0,
    Status: 0,
  }
  const dataUM = Object.keys(initUnitMeasure);
  const columnTableUM = [
    "[Item No_]",
    "[Code]",
    "[Qty_ per Unit of Measure]",
    "[Description]",
    "[Type]",
    "[Status]",
  ]
  const listTypeOfUM = [
    "" + typeof initUnitMeasure.ItemNo,
    "" + typeof initUnitMeasure.Code,
    "" + typeof initUnitMeasure.QtyperUnitofMeasure,
    "" + typeof initUnitMeasure.Description,
    "" + typeof initUnitMeasure.Type,
    "" + typeof initUnitMeasure.Status,
  ]
  const [listUnitMeasure, setListUnitMeasure] = useState({
    listItem: [],
    listItemFilter: [],
    PageF: 1,
    frRecord: 0,
    toRecord: 0,
    listRecord: 0,
    textSearch: "",
  })
  const [itemSelectUM, setItemSelectUM] = useState([]);
  const ResetValueColumnUM = () => {
    setItemSelectUM([]);
  }
  //Sale Price
  const initSalePrice = {
    ItemNo: "",
    UnitofMeasureCode: "",
    SalesType: 0,
    SalesCode: "",
    UnitPrice: 0,
    StartingDate: moment(new Date('06/01/2016')).format("yyyy-MM-DD"),
    EndingDate: moment(new Date('12/31/2030')).format("yyyy-MM-DD"),
    LotNo: "",
    VendorNo: "",
    LastDateModified: moment(new Date()).format("yyyy-MM-DD"),
    LoginID: userID,
  }
  const dataSP = Object.keys(initSalePrice);
  const columnTableSP = [
    "[Item No_]",
    "[Unit of Measure Code]",
    "[Sales Type]",
    "[Sales Code]",
    "[Unit Price]",
    "[Starting Date]",
    "[Ending Date]",
    "[Lot No_]",
    "[Vendor No_]",
    "[Last Date Modified]",
    "[LoginID]",
  ]
  const listTypeOfSP = [
    "" + typeof initSalePrice.ItemNo,
    "" + typeof initSalePrice.UnitofMeasureCode,
    "" + typeof initSalePrice.SalesType,
    "" + typeof initSalePrice.SalesCode,
    "" + typeof initSalePrice.UnitPrice,
    "" + typeof initSalePrice.StartingDate,
    "" + typeof initSalePrice.EndingDate,
    "" + typeof initSalePrice.LotNo,
    "" + typeof initSalePrice.VendorNo,
    "" + typeof initSalePrice.LastDateModified,
    "" + typeof initSalePrice.LoginID,

  ]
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
  const [itemSelectSP, setItemSelectSP] = useState([]);

  const [listItemUM, setListItemUM] = useState([])
  const ResetValueColumnSP = () => {
    setItemSelectSP([]);
  }
  const GetListItemUM = async (No) => {
    let h = await AccessData.GetDataTable(idsql, pwsql, strSQLListItemUMCode(No));
    if (h) {
      let list = h.value[0];
      setListItemUM(list);
    }
  }

   const ResetValueColumn = () => {//
    setPBOH(initPBOH);
    if(Tabview==="g"){
            setItemSelect([]);
        }
  }
  const GetListDef = async (p) => {
    setLoading(true);
    setTextSearch("");
    let strSQL = " ";
    strSQL += `select
    a.[No_] [No], 
    a.[Buy-from Vendor No_] [BuyfromVendorNo], 
    V.[Name] [FieldVendorName], 
    a.[Posting Description] [PostingDescription], 
    a.[Starting Date] [StartingDate], 
    a.[Ending Date] [EndingDate], 
    a.[Posting Date] [PostingDate], 
    a.[Document Date] [DocumentDate], 
    a.[Payment Terms Code] [PaymentTermsCode], 
	  P.[Description] [DescriptionP],
    a.[THC] [THC], 
    a.[Due Date] [DueDate], 
    a.[Currency Code] [CurrencyCode], 
    a.[Currency Factor] [CurrencyFactor], 
    a.[Status] [Status],
	  D.[Description] [DescriptionS],
    a.RowID 
    from [Purchase Blanket Order Header] a 
    left join Vendor V on V.[No_] = a.[Buy-from Vendor No_]
	  left join [Payment Term] P on P.Code = a.[Payment Terms Code] 
	  left join [DataIntLookup] D on D.Code = a.[Status] 
	  where D.[Type] = 0 and D.YourReference = 'trd'
    and a.[Posting Date] >= '${FFFromDate}' and  '${FFTD}' >= a.[Posting Date] and a.[Login ID] like N'${FFLoginID}'
    ORDER BY a.[No_];`;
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
    // console.log(PBOH.Name.length < 1)
    // if (PBOH.Name === null) {
    //   check = false;
    //   Error += "Tên Hàng Hóa bắt buộc nhập!!!. ";
    // } else if (PBOH.No.length < 1) {
    //   check = false;
    //   Error += "Nhóm mã hàng hóa bắt buộc nhập!!!. ";
    // } else if (PBOH.ItemGroup1.length < 1) {
    //   check = false;
    //   Error += "Nhóm kho bắt buộc nhập!!!. ";
    // } else if (PBOH.ItemCategoryCode.length < 1) {
    //   check = false;
    //   Error += "Ngành hàng bắt buộc nhập!!!. ";
    // } else if (PBOH.VendorNo.length < 1) {
    //   check = false;
    //   Error += "NCC Chính bắt buộc nhập!!!. ";
    // }
    //console.log("A", check)
    if (check === false) {
      setNotic({
        result: "error",
        message: Error,
      });
    } else {
      let so = await AccessData.GenerateOrderNo(
        idsql,
        pwsql,
        "PurchaseBlkOrder",
        `and [Open] = 0`
      );
      let sqlInsert = await AccessData.SQLInsert(
        "Purchase Blanket Order Header",
        columnTable,
        columnTableNoBracket,
        PBOH,
        data,
        listTypeOfPBOH,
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
        GetListDef(pageRow);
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
  // const SQLInsert = async (tableName, columnTable, columnTableNoBracket, table, data, listTypeOf) => {
  //   let strcolin = "";
  //   for (let i = 0; i < columnTable.length; i++) {
  //     strcolin += columnTable[i] + ", ";
  //   }
  //   strcolin = strcolin.slice(0, -2);
  //   let sqlGetColumn = await AccessData.GetListColumnTableDatabase(
  //     idsql,
  //     pwsql,
  //     tableName,
  //     strcolin
  //   );
  //   let sqlInsert = sqlGetColumn.value[0];
  //   for (let i = 1; i < columnTable.length; i++) {
  //     if (listTypeOf[i] === "string")
  //       sqlInsert = sqlInsert.replaceAll(`_0${columnTableNoBracket[i]}0_`, AccessData.IsDBNULL(table[data[i].toString()], ""));
  //     else if (listTypeOf[i] === "number")
  //       sqlInsert = sqlInsert.replaceAll(`_0${columnTableNoBracket[i]}0_`, AccessData.IsDBNULL(table[data[i].toString()], 0));
  //     else if (listTypeOf[i] === "object")
  //       sqlInsert = sqlInsert.replaceAll(`_0${columnTableNoBracket[i]}0_`, AccessData.IsDBNULL(moment(table[data[i].toString()].format('yyyy-MM-DD')), ""));
  //   }
  //   return sqlInsert;
  // }
  const UpdateRow = async () => {
    setLoading(true);
    let check = true;
    let Error = "";
    // if (PBOH.Name === null) {
    //   check = false;
    //   Error += "Tên Hàng Hóa bắt buộc nhập!!!. ";
    // } else if (PBOH.ItemCategoryCode === null) {
    //   check = false;
    //   Error += "Ngành hàng bắt buộc nhập!!!. ";
    // } else if (PBOH.VendorNo === null) {
    //   check = false;
    //   Error += "NCC Chính bắt buộc nhập!!!. ";
    // }
    if (check === false) {
      setNotic({
        result: "error",
        message: Error
      })
    } else {
      let sqlUpdate = await AccessData.sqlUpdate(
        "[Purchase Blanket Order Header]",
        columnTable,
        PBOH,
        data,
        listTypeOfPBOH
      );
      let pC = await AccessData.SetDatabase(idsql, idsql, sqlUpdate);
      if (pC.value[0].toString() === "success") {
        setNotic({
          result: "success",
          message: "Bạn đã cập nhật " +
            PBOH.No.toString() +
            " - " +
            PBOH.BuyfromVendorNo.toString() +
            " thành công!!!\r\n"
        })
        await GetListDef(PageF);
        CloseModal();
        ResetValueColumn();
      } else {
        console.log(pC.value[0].toString());
        setNotic({
          result: "error",
          message: "Lỗi không thể cập nhật??? "
        })
      }
    }
    setLoading(false);
  };
  const Delete = async () => {
    setLoading(true);
    let check = true;
    let error = "";
    let checkValueEntry = await AccessData.GetDataTable(idsql, pwsql, strSQLCheckValueEntry(itemSelect.No));
    if (!itemSelect) {
      check = false;
      error += "Bạn chưa chọn dữ liệu cần xóa!!!\r\n ";
    }
    else if (itemSelect.Status === 2) {
      //Đã duyệt không được xóa
      check = false;
      error += `Hàng hóa ${itemSelect.No} - ${itemSelect.Name} đã duyệt`;
    }
    else if (checkValueEntry.value[0].length > 0) {
      check = false;
      error += `Hàng hóa ${itemSelect.No} - ${itemSelect.Name} đã mở sổ`;
    }
    if (check === false) {
      setNotic({
        result: "error",
        message: error,
      });
    } else {
      let strSqlDeleteItem = `DELETE FROM [Item] WHERE [RowID] =${AccessData.IsDBNULL(itemSelect.RowID, 0)};`;
      strSqlDeleteItem += `DELETE FROM [Sales Price] Where [Item No_] = N'${itemSelect.No}';`
      strSqlDeleteItem += `DELETE FROM [Item Unit of Measure] Where [Item No_] = N'${itemSelect.No}';`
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
        if (itemSelectUM === item) setItemSelectUM([]);
        else setItemSelectUM(item);
      }
      else if (t === 2) {
        if (itemSelectSP === item) setItemSelectSP([]);
        else setItemSelectSP(item);
      }
    }
  };
  const HandlerPagination = (p, itemlist, type) => {
    if (type === 0) {
      NextPreviousList(p);
    } else if (type === 1) {
      NextPreviousListItem(p, itemlist);
    }
  }
  const RollBackMainPage = async () => {
    setTabview("g");
    ResetValueColumn();
  }
  useEffect(() => {
    GetListDef(1);
    // GetListUM(1);
    let t = AccessData.CheckRolesUser(UserRoles, codemenu);
    setMenuRoles(t[0]);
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
            {parseInt(itemSelect.RowID) > 0 &&
              (parseInt(MenuRoles.All) === 1 ||
                parseInt(MenuRoles.Edit) === 1) ? (
              <div
                className="divbutonH bg-orange-300 hover:bg-orange-400"
                title="Chỉnh sửa dữ liệu"
                onClick={() => {
                  OpenModal(2, "Chỉnh sửa dữ liệu", "", "", itemSelect);
                }}
              >
                <RiEdit2Line size={18} color="#fff" title="Chỉnh sửa" />
              </div>
            ) : null}
            {parseInt(itemSelect.RowID) > 0 &&
              (parseInt(MenuRoles.All) === 1 ||
                parseInt(MenuRoles.Delete) === 1) ? (
              <div
                className="divbutonH bg-red-600 hover:bg-red-700"
                title="Xóa dữ liệu"
                onClick={() => {
                  OpenModal(
                    104,
                    "Warning",
                    "Bạn chắc chắn muốn xóa dữ liệu???\r\n " +
                    AccessData.IsDBNULL(itemSelect.Code, "") +
                    " - " +
                    AccessData.IsDBNULL(itemSelect.Name, ""),
                    "w",
                    null
                  );
                }}
              >
                <IoIosTrash size={18} color="#fff" />
              </div>
            ) : null}
            {parseInt(itemSelect.RowID) > 0 &&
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
            {/* <div className="divbutonH bg-[#0F3ED5]" title="Xác nhận thông tin">
              <p className="pbutonH">1</p>
            </div>
            <div className="divbutonH bg-[#0F3ED5]" title="Xác nhận thông tin">
              <p className="pbutonH">2</p>
            </div>
            <div className="divbutonH bg-[#0F3ED5]" title="Xác nhận thông tin">
              <p className="pbutonH">3</p>
            </div>
            <div className="divbutonH bg-[#0F3ED5]" title="Xác nhận thông tin">
              <p className="pbutonH">4</p>
            </div> */}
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
              <div
                className="divbtnFilterH bg-[#fff]"
                title="Lọc dữ liệu"
                onClick={() => {
                  OpenModal(500, "Lọc dữ liệu", "Lọc dữ liệu", "", null);
                }}
              >
                <TfiFilter size={16} color="#000" />
              </div>
            </div>
          </div>
          <div className={`${AccessData.TableHO} w-screen overflow-auto my-2 flex items-start`}> {/* h-[calc(100vh-170px)] */}
            <table className="table-auto w-full">
              <thead className="sticky top-0">
                <tr>
                  <th>STT</th>
                  <th>SỐ HĐ</th>
                  <th>Mua Từ NCC</th>
                  <th>Tên NCC</th>
                  <th>Tên CT Hậu Mãi</th>
                  <th>Ngày Bắt Đầu</th>
                  <th>Ngày Kết Thúc</th>
                  <th>Ngày Lập</th>
                  <th>Ngày Hợp Đồng</th>
                  <th>ĐK Thanh Toán</th>
                  <th>Hạn Mức Tín Dụng</th>
                  <th>Ngày Tới Hạn</th>
                  <th>Mã tiền tệ</th>
                  <th>Tỷ Giá</th>
                  <th>Trạng thái</th>
                </tr>
              </thead>
              <tbody>
                {listDefFilter &&
                  listDefFilter.map((item, i) => {
                    let cs = "";
                    if (item.RowID === itemSelect.RowID) {
                      cs = "trSelect";
                    }
                    return (
                      <tr
                        className={`${cs}`}
                        key={i}
                        onClick={() => {
                          ClickRow(item, 1);
                        }}
                      >
                        <td>{i + 1}</td>
                        <td>{AccessData.IsDBNULL(item.No, "")}</td>
                        <td>{AccessData.IsDBNULL(item.BuyfromVendorNo, "")}</td>
                        <td>{AccessData.IsDBNULL(item.FieldVendorName, "")}</td>
                        <td>{AccessData.IsDBNULL(item.PostingDescription, "")}</td>
                        <td>{AccessData.IsDBNULL(moment(item.StartingDate).format('DD-MM-yyyy'), "")}</td>
                        <td>{AccessData.IsDBNULL(moment(item.EndingDate).format('DD-MM-yyyy'), "")}</td>
                        <td>{AccessData.IsDBNULL(moment(item.PostingDate).format('DD-MM-yyyy'), "")}</td>
                        <td>{AccessData.IsDBNULL(moment(item.DocumentDate).format('DD-MM-yyyy'), "")}</td>
                        <td>{AccessData.IsDBNULL(item.DescriptionP, "")}</td>
                        <td className="text-right">{AccessData.IsDBNULL(item.THC, 0)}</td>
                        <td>{AccessData.IsDBNULL(moment(item.DueDate).format('DD-MM-yyyy'), "")}</td>
                        <td>{AccessData.IsDBNULL(item.CurrencyCode, "")}</td>
                        <td className="text-right">{AccessData.IsDBNULL(item.CurrencyFactor, 0)}</td>
                        <td>{AccessData.IsDBNULL(item.DescriptionS, "")}</td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
          <div className="flex flex-wrap w-screen items-center">
            <div className='flex ml-auto'>
              <Pagination type={0} HandlerPagination={HandlerPagination} listpage={{ Listtype: 0, List: listDef, ListRecord: ListRecord, frRecord: frRecord, toRecord: toRecord, PageF: PageF }} params={{ bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "" }} />
            </div>
          </div>
        </div>
      ) : null}
      {Tabview === "d" &&
        (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
        <div className='flex flex-wrap bg-[#fff] min-h-[600px] content-start overflow-x-hidden py-1 px-1'>
          <div className="flex flex-wrap w-screen items-center cursor-pointer py-2">
            <div className="flex">
              <div className='flex flex-wrap w-3/12'>
                <Button type={9} {...props} item={null} hide={false} HandleButtonClick={RollBackMainPage} params={{}} />

              </div>
            </div>
          </div>
          <div className="flex flex-wrap w-full items-center mb-1">
            <TabContent type={0} title={"Chi tiết hợp đồng"} params={{ opentab: true, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
              Content={
                <div className="flex flex-wrap items-center w-full p-1 max-md:w-screen max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200">
                  {
                    GetDetailItem(PBOH)
                  }
                </div>
              }
            />
          </div>

        </div>
      ) : null}
      {showModal === true && showNotic === false ? (
        <>
          <div className="modal" id="md1">
            <div className="modaldiv2">{ReturnModal()}</div>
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
          <div className="opacity-30 fixed inset-0 z-40 bg-black"></div>
        </>
      ) : null}
      {loading === true && showModal === false && showNotic === false ? (
        <Loading />
      ) : null}
    </div>
  );
}
