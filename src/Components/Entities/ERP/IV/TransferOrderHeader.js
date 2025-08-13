import { useEffect, useState } from "react";
import HeaderPage from "../../../Views/Menu/HeaderPage";
import { debounce } from "lodash";
import { Input, Label, Loading, TextArea } from "../../../Common";
import AccessData from "../../../../AccessData/AccessData";
import moment from "moment";
import TabContent from "../../../Views/TabContent/TabContent";
import { Filter, InputContainer } from "../../../Container";
import {  getEndOfMonth } from "../../../Helpers/filterHelpers";//convertToOptionList,
import RowInput from "../../../Views/RowInput/RowInput";

import Notic from "../../../Common/Notic";
import { Tab2, TabHeader2 } from '../../../Container/TabView';

//import AddNewRow from '../../../Features/ERP/IV/TransferOrderHeader/AddNewRow';
import UpdateRow from '../../../Features/ERP/IV/TransferOrderHeader/UpdateRow';
import DeleteRow from "../../../Features/ERP/IV/TransferOrderHeader/DeleteRow";
import Button from "../../../Views/Button/Button";
import InputSearchList from "../../../Views/RowInput/InputSearchList";
import { BsArrowClockwise, BsInfo } from "react-icons/bs";
import Pagination from "../../../Views/Pagination/Pagination";
import { TableAutomatic } from "../../../Common/TableAutomatic";
import TransferOrderLine from "../../../EntityDetails/ERP/IV/TransferOrderLine/TransferOrderLine";
import SubmitTRO from "../../../Features/ERP/IV/TransferOrderHeader/SubmitTRO";
import ReOpenTRO from "../../../Features/ERP/IV/TransferOrderHeader/ReOpenTRO";
import TransferOrderShipment from "../../../Features/ERP/IV/TransferOrderHeader/TransferOrderShipment";
import TransferOrderReceipt from "../../../Features/ERP/IV/TransferOrderHeader/TransferOrderReceipt";
import TransferRequireShipment from "../../../Features/ERP/IV/TransferOrderHeader/TransferRequireShipment";

export default function TransferOrderHeader(props) {
  //nhung bien can thiet
  const codemenu = props.codemenu;
  const scrname = props.scrname;
  const [UserRoles] = useState(props.data.UserRoles);
  const [MenuRoles, setMenuRoles] = useState([]);
  const [idsql] = useState(props.data.tb[0].id);
  const [pwsql] = useState(props.data.tb[0].pw);
  const [PageRecord] = useState(props.data.tb[0].PageRecord);
  const [userID] = useState(props.data.tb[0].UserID);
  const [notic, setNotic] = useState(null);
  const [resOrder] = useState(props.data.tb[0].ResponsibilityCenter);
  //const [srcOrder] = useState(props.data.tb[0].SourceCode);
  const handleFilter = async () => {
    try {
      if ((filters.FFToDate < filters.FFFromDate) || !moment(filters.FFToDate).isValid() || !moment(filters.FFFromDate).isValid()) {
        setNotic({
          result: "Error",
          message: "Ngày tìm kiếm không đúng!!!",
        });
        return;
      }
      await GetListDef(1)
      
      return { status: 'success' }
    } catch (err) { console.log(err) }
  }

  //const [ListSourceCode, setListSourceCode] = useState([]);
  const [ListRespon, setListRespon] = useState([]);

  const HandlerRowInputChange = (value, type, item) => {
    if (parseInt(type) === 501) {
      setFilters(pre => ({
        ...pre,
        FFRespon: value
      }));
    }
    else if (parseInt(type) === 502) {
      setFilters(pre => ({
        ...pre,
        FFToRespon: value
      }));
    }
    // else if (parseInt(type) === 101) {
    //   setFFStatus(parseInt(value));
    // }
  }

  const handleChangeFilter = (e) => {
    const { name, value } = e.target;
    setFilters(pre => ({
      ...pre,
      [name]: value,
    }))

  }

  const [filters, setFilters] = useState({
    FFFromDate: moment(new Date()).format('YYYY-01-01'),
    FFToDate: getEndOfMonth(),
    FFUser: userID,
    //FFFromSourceCode: srcOrder,
    FFFromRespon: resOrder,
    //FFToSourceCode: '',
    FFToRespon: '',
  });

  const [Tabview, setTabview] = useState('g');
  const [loading, setLoading] = useState(true);
  const [listDef, setListDef] = useState([]);
  const [listDefFilter, setListDefFilter] = useState([]);
  const [PageF, setPageF] = useState(1);
  const [frRecord, setFrRecord] = useState(0);
  const [toRecord, setToRecord] = useState(0);
  const [ListRecord, setListRecord] = useState(0);
  const [itemSelect, setItemSelect] = useState([]);
   const ResetValueColumn = () => {//
    if(Tabview==="g"){
            setItemSelect([]);
        }
  }

  const GetListDef = async (p) => {
    setLoading(true);
    let strSQL = `SELECT a.[No_] No,a.[From Location Code] FromLocationCode,a.[To location Code] ToLocationCode,a.[Document Date] DocumentDate,a.[Posting Date] PostingDate
        ,a.[In Transit Location Code] InTransitLocationCode,a.[Shipment No_] ShipmentNo,a.[Receipt No_] ReceiptNo,a.[External Document No_] ExternalDocumentNo,a.[Your Reference] [YourReference]
        ,a.[Description] [Description],a.[Transaction Type] TransactionType,a.[Transport Method] TransportMethod,a.[Source Code] SourceCode,a.[Responsibility Center] ResponsibilityCenter
        ,a.[Currency Code] CurrencyCode,a.[Currency Factor] CurrencyFactor,a.[Status] [Status],a.[Login ID] LoginID,a.[Document Type] DocumentType,a.[RowID],a.[Time]
        ,a.[From Source Code] FromSourceCode,a.[To Source Code] ToSourceCode,a.[From Responsibility Center] FromResponsibilityCenter,a.[To Responsibility Center] ToResponsibilityCenter
        ,e.[Description] [eStatus],fr.Name FromRPName,tr.Name ToRPName,fl.Name FTukho,tl.Name FDenkho
        FROM [Transfer Order Header] a LEFT JOIN [DataIntLookup] e ON a.[Status] = e.[Code] AND e.[type] = 0 and e.[YourReference] = 'TransferOrder'
        LEFT JOIN [Responsibility Center] fr ON a.[From Responsibility Center] = fr.Code
        LEFT JOIN [Responsibility Center] tr ON a.[To Responsibility Center] = tr.Code
        LEFT JOIN [Location] fl ON a.[From Location Code] = fl.Code
        LEFT JOIN [Location] tl ON a.[To Location Code] = tl.Code
        WHERE a.[Transaction Type] = 0 AND a.[Status] NOT IN (100,3) AND a.[Posting Date] BETWEEN '${moment(filters.FFFromDate).format("yyyy-MM-DD 0:0")}' AND '${moment(filters.FFToDate).format("yyyy-MM-DD 23:59:59")}'
        ${filters.FFFromRespon!==""?AccessData.CheckRange(" AND ", "a.[From Responsibility Center]", filters.FFFromRespon, 0):``}
        ${filters.FFToRespon!==""?AccessData.CheckRange(" AND ", "a.[To Responsibility Center]", filters.FFToRespon, 0):``}
      `;
      //${filters.FFUser!==""?` AND a.[Login ID] LIKE N'${filters.FFUser}'`:``}
      // ${filters.FFFromSourceCode!==""?AccessData.CheckRange(" AND ", "a.[From Source Code]", filters.FFFromSourceCode, 0):``}
      // ${filters.FFToSourceCode!==""?AccessData.CheckRange(" AND ", "a.[To Source Code]", filters.FFToSourceCode, 0):``}
        
    let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
    if (!h || !h.value || !Array.isArray(h.value) || h.value.length === 0) {
      console.error("Invalid data structure returned:", h);
      return; 
    }

    if (h) {
      let list = h.value[0];
      let fp = 0;
      if (p <= 1) { fp = 0; setPageF(1); } else { fp = p - 1; setPageF(p); }
      let list2 = list.filter((item, i) => (i >= fp * PageRecord && i < PageRecord * p));
      setListDef(list);
      setListDefFilter(list2);
      setListRecord(list.length);
      setFrRecord(parseInt((fp * PageRecord) + 1));
      let tr = parseInt(PageRecord * p);
      if (tr > list.length) { tr = list.length; }
      setToRecord(tr);
    }
    setLoading(false);
  }

  const NextPreviousList = (p) => {
    setLoading(true);
    let fp = p - 1;
    if (PageRecord * p > listDef.length) {
      fp = Math.ceil((listDef.length / PageRecord)) - 1;
      p = listDef.length / PageRecord;
    }
    if (fp < 0) {
      fp = 0;
      p = 1;
    }
    setPageF(p);
    let list2 = listDef.filter((item, i) => (i >= fp * PageRecord && i < PageRecord * p));
    setListDefFilter(list2);
    setFrRecord(parseInt((fp * PageRecord) + 1));
    let tr = parseInt(PageRecord * p);
    if (tr > listDef.length) { tr = listDef.length; }
    setToRecord(tr);
    setLoading(false);
  }
  const HandlerPagination = (p, itemlist, type) => {
    if (type === 0) {
      NextPreviousList(p);
    }
  }
  const ClickRow = async (item) => {
    if (Tabview === "g" || Tabview === "d") {
      if (itemSelect === item) {
        setItemSelect([]);
      } else {
        setItemSelect(item);
      }
    }

  }
  const OpenDetail = async () => {
    if (itemSelect) {
      // setItem(itemSelect);
      setTabview("d");

    }
  }

  const ReloadDataSelected = async (docno) => {
    setLoading(true);
    setItemSelect(null);
    let strSQL = `SELECT a.[No_] No,a.[From Location Code] FromLocationCode,a.[To location Code] ToLocationCode,a.[Document Date] DocumentDate,a.[Posting Date] PostingDate
        ,a.[In Transit Location Code] InTransitLocationCode,a.[Shipment No_] ShipmentNo,a.[Receipt No_] ReceiptNo,a.[External Document No_] ExternalDocumentNo,a.[Your Reference] [YourReference]
        ,a.[Description] [Description],a.[Transaction Type] TransactionType,a.[Transport Method] TransportMethod,a.[Source Code] SourceCode,a.[Responsibility Center] ResponsibilityCenter
        ,a.[Currency Code] CurrencyCode,a.[Currency Factor] CurrencyFactor,a.[Status] [Status],a.[Login ID] LoginID,a.[Document Type] DocumentType,a.[RowID],a.[Time]
        ,a.[From Source Code] FromSourceCode,a.[To Source Code] ToSourceCode,a.[From Responsibility Center] FromResponsibilityCenter,a.[To Responsibility Center] ToResponsibilityCenter
        ,e.[Description] [eStatus],fr.Name FromRPName,tr.Name ToRPName,fl.Name FTukho,tl.Name FDenkho
        FROM [Transfer Order Header] a LEFT JOIN [DataIntLookup] e ON a.[Status] = e.[Code] AND e.[type] = 0 and e.[YourReference] = 'TransferOrder'
        LEFT JOIN [Responsibility Center] fr ON a.[From Responsibility Center] = fr.Code
        LEFT JOIN [Responsibility Center] tr ON a.[To Responsibility Center] = tr.Code
        LEFT JOIN [Location] fl ON a.[From Location Code] = fl.Code
        LEFT JOIN [Location] tl ON a.[To Location Code] = tl.Code WHERE a.[No_] =N'${docno}';`;
    let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
    if (h) {
      let list = h.value[0];
      if (list) {
        let item = list[0];
        setItemSelect(item);
      }
    }

    setLoading(false);
  }

 
  const RollBackMainPage = async () =>{
    setTabview("g"); 
    ResetValueColumn();
  }

  useEffect(() => {
    (async () => {
      let t = AccessData.CheckRolesUser(UserRoles, codemenu);
      setMenuRoles(t[0]);
      await GetListDef(1);
      let OSc = "";
      if (props.data.tb[0].SourceCode.toString().length > 0) {
        OSc = AccessData.CheckRangeLike(" AND ", "e.Code", props.data.tb[0].SourceCode.toString(), 0);
      }
      let h = null;//await AccessData.GetListSourceCode(idsql, pwsql, OSc);
      // if (h) {
      //   let l = h.value[0];
      //   setListSourceCode(l);
      // }
      OSc = "";
      if (props.data.tb[0].ResponsibilityCenter.toString().length > 0) { OSc = AccessData.CheckRangeLike(" AND ", "e.Code", props.data.tb[0].ResponsibilityCenter.toString(), 0); }
      h = await AccessData.GetListResponsibilityCenter(idsql, pwsql, OSc);
      if (h) {
        let l = h.value[0];
        setListRespon(l);
      }


    })();
    window.addEventListener('keydown', e => {
      // if (e.key === 'Escape') {
      //     setItemSelect([]);
      // }
    });
  }, []);

  return (
    <div className='flex flex-wrap w-full h-full px-1 py-1 bg-transparent bg-cover'>
      <div className='flex w-full cursor-pointer h-7 hover:underline hover:underline-offset-1'>
        <div className="flex w-full h-7">
          <HeaderPage type={0} scrname={scrname} handler={props.handler} />
        </div>
      </div>
      {Tabview === "g" && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
        <div className='flex flex-wrap bg-[#fff] min-h-[600px] overflow-x-hidden py-1 px-1'>
          <div className="flex flex-wrap items-center w-screen cursor-pointer">
            <div className='divbutonH bg-[#0F3ED5]' title='Reload dữ liệu' onClick={debounce(() => { GetListDef(1); }, 500)}>
              <BsArrowClockwise size={18} color='#fff' />
            </div>
            {/* {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1) ? ( giống addnew bên Planning
              <AddNewRow
                ResetValueColumn={ResetValueColumn}
                GetListDef={GetListDef}
                PageF={PageF}
                listDef={listDef}
                ReloadDataSelected={ReloadDataSelected}
                setTabview={setTabview}
              />
            ) : (null)} */}

            {itemSelect && parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 ||
              parseInt(MenuRoles.Read) === 1) ? (
              <div className="divbutonH bg-[#0F3ED5]" title="Xem thông tin" onClick={() => {OpenDetail();}}>
                <BsInfo size={20} color="#fff" />
              </div>
            ) : null}

            <div className='flex ml-auto'>
              <InputSearchList type={0} listDef={listDef} setListDefFilter={setListDefFilter} PageF={PageF}
                setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
              <Filter handleFilter={handleFilter}>
                <InputContainer type="filter">
                  <div className="md:w-1/3">
                    <Label name='Từ ngày:' left />
                  </div>
                  <div className="md:w-2/3 border-[#d6d6d6] border rounded-md">
                    <div className="relative mt-auto">
                      <Input id='FFFromDate' name='FFFromDate' type="date" value={filters.FFFromDate} onChange={handleChangeFilter} />
                    </div>
                  </div>
                </InputContainer>
                <InputContainer type="filter">
                  <div className="md:w-1/3">
                    <Label name='Đến ngày:' right />
                  </div>
                  <div className="md:w-2/3 border-[#d6d6d6] border rounded-md">
                    <div className="relative mt-auto">
                      <Input id='FFToDate' name='FFToDate' type="date" value={filters.FFToDate} onChange={handleChangeFilter} />
                    </div>
                  </div>
                </InputContainer>
                {/* <RowInput valueinput={filters.FFFromSourceCode} List={ListSourceCode} type={0} params={{
                    readOnly: false, showSearch: true, allowClear: true, type: 501, kind: "select", id: "FFRowInput504", mode: "multiple",
                    title: "Từ chi nhánh", bgstyle1: "flex items-center min-w-80 mb-4", bgstyle2: "w-1/3 pl-1", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: ""
                }} HandlerChange={HandlerRowInputChange} /> */}
                <RowInput valueinput={filters.FFFromRespon} List={ListRespon} type={0} params={{
                    readOnly: false, showSearch: true, allowClear: true, type: 502, kind: "select", id: "FFRowInput504", mode: "multiple",
                    title: "Từ TTPP", bgstyle1: "flex items-center min-w-80 mb-4", bgstyle2: "w-1/3 pl-1", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: ""
                }} HandlerChange={HandlerRowInputChange} />
                {/* <RowInput valueinput={filters.FFToSourceCode} List={ListSourceCode} type={0} params={{
                    readOnly: false, showSearch: true, allowClear: true, type: 503, kind: "select", id: "FFRowInput504", mode: "multiple",
                    title: "Đến chi nhánh", bgstyle1: "flex items-center min-w-80 mb-4", bgstyle2: "w-1/3 pl-1", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: ""
                }} HandlerChange={HandlerRowInputChange} /> */}
                <RowInput valueinput={filters.FFToRespon} List={ListRespon} type={0} params={{
                    readOnly: false, showSearch: true, allowClear: true, type: 504, kind: "select", id: "FFRowInput504", mode: "multiple",
                    title: "Đến TTPP", bgstyle1: "flex items-center min-w-80 mb-4", bgstyle2: "w-1/3 pl-1", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: ""
                }} HandlerChange={HandlerRowInputChange} />
                {/* <InputContainer type="filter">
                  <div className="md:w-1/3">
                    <Label name='Người dùng:' left />
                  </div>
                  <div className="md:w-2/3 border-[#d6d6d6] border rounded-md">
                    <div className="relative mt-auto">
                      <Input id='FFUser' name='FFUser' value={filters.FFUser} onChange={handleChangeFilter} />
                    </div>
                  </div>
                </InputContainer> */}
              </Filter>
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
              indexCol={false}
              FixColumn={0}
              ArrayColumn={{
                Title: ['Số','Từ TTPP','Tên','Từ kho','Tên','Đến TTPP','Tên','Đến kho','Tên','Đơn dự trù','Ghi chú','Ngày ghi sổ','Ngày chứng từ','Ngày xuất','Ngày nhập','Trạng thái','Login ID','Ngày cập nhật'],
                Column: ['No','FromResponsibilityCenter','FromRPName','FromLocationCode','FTukho','ToResponsibilityCenter','ToRPName','ToLocationCode','FDenkho','YourReference','Description','PostingDate','DocumentDate','ShipmentDate','ReceiptDate','eStatus','LoginID','Time'],
                ColumnType: ['','','','','','','','','','','','d','d','d','d','','','dt'],
                ColumnClass: ['','','','','','','','','','','','','','','','','',''],
                ColumnFormat: ['','','','','','','','','','','','','','','','','',''],
                ReturnSumColumn: ['','','','','','','','','','','','','','','','','',''],
                ColumnLookup: [],
                ListLookup: []
              }}
              ArrayStyleRow={{
                Column: ['Status', 'Status', 'Status', 'Status', 'Status', 'Status', 'Status', 'Status'],
                Logic: ['=', '=', '=', '=', '=', '=', '=', '='],
                ValueLogic: [2, 3, 4, 5, 7, 104, 404, 100],
                Style: ['trSt2', 'trSt3', 'trSt100', 'trSt5', 'trSt100', 'trDeleted', 'trDeleted', 'trSt100']
              }}
            />
            
          </div>
          <div className="flex flex-wrap items-center w-screen">
            <div className='flex ml-auto'>
              <Pagination type={0} HandlerPagination={HandlerPagination} listpage={{ Listtype: 0, List: listDef, ListRecord: ListRecord, frRecord: frRecord, toRecord: toRecord, PageF: PageF }} params={{ bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "" }} />
            </div>
          </div>
        </div>
      ) : (null)}
      {itemSelect && 
        Tabview === "d" &&
          (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
          <Tab2>
            <TabHeader2>
              <div className="flex w-full">
                <div className='flex flex-wrap w-3/12'>
                  <Button type={9} {...props} item={null} hide={false} HandleButtonClick={RollBackMainPage} params={{}} />
                  <div className="flex w-5 max-[599px]:w-0"></div>
                  {itemSelect && parseInt(itemSelect.RowID) > 0 && itemSelect.Status < 2 ? (
                    <UpdateRow
                      idsql={idsql}
                      pwsql={pwsql}
                      itemSelect={itemSelect}
                      GetListDef={GetListDef}
                      ResetValueColumn={ResetValueColumn}
                      PageF={PageF}
                      ReloadDataSelected={ReloadDataSelected}
                    />
                  ) : (null)}

                  {itemSelect && parseInt(itemSelect.RowID) > 0 && itemSelect.Status < 2 ? (
                    <DeleteRow
                      itemSelect={itemSelect}
                      idsql={idsql}
                      setNotic={setNotic}
                      pwsql={pwsql}
                      GetListDef={GetListDef}
                      ResetValueColumn={ResetValueColumn}
                      PageF={PageF}
                      setTabview={setTabview} />
                  ) : (null)}
                </div>
                <div className='flex flex-wrap w-9/12 px-1 justify-end items-center'>
                  {itemSelect && itemSelect.Status < 2 ?
                    <SubmitTRO
                      itemSelect={itemSelect}
                      ReloadDataSelected={ReloadDataSelected}
                      GetListDef={GetListDef}
                      PageF={PageF} />
                    : <></>}
                  {itemSelect && itemSelect.Status === 2 ?
                    <ReOpenTRO
                      itemSelect={itemSelect}
                      ReloadDataSelected={ReloadDataSelected}
                      GetListDef={GetListDef}
                      PageF={PageF} />
                    : <></>}
                  {itemSelect && itemSelect.Status === 2 ?
                    <TransferRequireShipment
                      itemSelect={itemSelect}
                      ReloadDataSelected={ReloadDataSelected}
                      GetListDef={GetListDef}
                      PageF={PageF} />
                    : <></>}
                  {/* {itemSelect && itemSelect.Status === 3 ?
                    <TransferOrderShipment
                      itemSelect={itemSelect}
                      ReloadDataSelected={ReloadDataSelected}
                      GetListDef={GetListDef}
                      PageF={PageF} />
                    : <></>}
                  {itemSelect && itemSelect.Status === 4 ?
                    <TransferOrderReceipt
                      itemSelect={itemSelect}
                      ReloadDataSelected={ReloadDataSelected}
                      GetListDef={GetListDef}
                      PageF={PageF} />
                    : <></>} */}
                </div>
              </div>
            </TabHeader2>
            <div className="flex flex-wrap items-center w-full mb-1">
              <TabContent type={0} title={`#${itemSelect.No}`} params={{ opentab: true, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                Content={
                  <div className="flex flex-wrap items-center w-full px-1 max-[799px]:w-screen py-2 border border-t-0 border-blue-200">
                    {/* <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Số: ' /></div><div className='w-3/5 bg-white'><Label className='inputstyle1' name={itemSelect.No} /></div></InputContainer> */}
                    {/* <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Từ chi nhánh: ' /></div><div className='w-3/5 bg-white'><Label className='inputstyle1' name={itemSelect.FromSourceCode} /></div></InputContainer>
                    <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Từ chi nhánh: ' /></div><div className='w-3/5 bg-white'><Label className='inputstyle1' name={itemSelect.FTUDV} /></div></InputContainer> */}
                    <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Từ TT: ' /></div><div className='w-3/5 bg-white'><Label className='inputstyle1' name={itemSelect.FromResponsibilityCenter} /></div></InputContainer>
                    <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Tên: ' /></div><div className='w-3/5 bg-white'><TextArea className='inputstyle1' value={itemSelect.FromRPName} /></div></InputContainer>
                    <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Từ kho: ' /></div><div className='w-3/5 bg-white'><Label className='inputstyle1' name={itemSelect.FromLocationCode} /></div></InputContainer>
                    <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Tên: ' /></div><div className='w-3/5 bg-white'><TextArea className='inputstyle1' value={itemSelect.FTukho} /></div></InputContainer>
                    {/* <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Đến chi nhánh: ' /></div><div className='w-3/5 bg-white'><Label className='inputstyle1' name={itemSelect.ToSourceCode} /></div></InputContainer>
                    <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Đến chi nhánh: ' /></div><div className='w-3/5 bg-white'><Label className='inputstyle1' name={itemSelect.FDenDV} /></div></InputContainer> */}
                    <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Đến TT: ' /></div><div className='w-3/5 bg-white'><Label className='inputstyle1' name={itemSelect.ToResponsibilityCenter} /></div></InputContainer>
                    <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Tên: ' /></div><div className='w-3/5 bg-white'><TextArea className='inputstyle1' value={itemSelect.ToRPName} /></div></InputContainer>
                    <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Đến kho: ' /></div><div className='w-3/5 bg-white'><Label className='inputstyle1' name={itemSelect.ToLocationCode} /></div></InputContainer>
                    <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Tên: ' /></div><div className='w-3/5 bg-white'><TextArea className='inputstyle1' value={itemSelect.FDenkho} /></div></InputContainer>
                    <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Số đơn dự trù: ' /></div><div className='w-3/5 bg-white'><Label className='inputstyle1' name={itemSelect.YourReference} /></div></InputContainer>
                    <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Ghi chú: ' /></div><div className='w-3/5 bg-white'><TextArea className='inputstyle1' value={itemSelect.Description} /></div></InputContainer>
                    <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Ngày ghi sổ: ' /></div><div className='w-3/5 bg-white'><Label className='inputstyle1' name={moment(itemSelect.PostingDate).format('DD/MM/yyyy')} /></div></InputContainer>
                    <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Ngày chứng từ: ' /></div><div className='w-3/5 bg-white'><Label className='inputstyle1' name={moment(itemSelect.DocumentDate).format('DD/MM/yyyy')} /></div></InputContainer>
                    <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Ngày xuất: ' /></div><div className='w-3/5 bg-white'><Label className='inputstyle1' name={moment(itemSelect.ShipmentDate).format('DD/MM/yyyy')} /></div></InputContainer>
                    <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Ngày nhập: ' /></div><div className='w-3/5 bg-white'><Label className='inputstyle1' name={moment(itemSelect.ReceiptDate).format('DD/MM/yyyy')} /></div></InputContainer>
                    <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Trạng thái: ' /></div><div className='w-3/5 bg-white'>
                      <Label className={`text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end rounded-sm border-[#d6d6d6] border-b ${parseInt(itemSelect.Status) === 104 ? "BoxSt404" :
                        (parseInt(itemSelect.Status) === 100 ? "BoxSt100" : ((parseInt(itemSelect.Status) === 2 || parseInt(itemSelect.Status) === 3 || parseInt(itemSelect.Status) === 4 || parseInt(itemSelect.Status) === 5 || parseInt(itemSelect.Status) === 6 || parseInt(itemSelect.Status) === 7 || parseInt(itemSelect.Status) === 8 || parseInt(itemSelect.Status) === 9 ? "BoxSt2" : (parseInt(itemSelect.Status) === 104 ? "BoxSt404" : (parseInt(itemSelect.Status) === 105 ? "BoxSt105" : (""))))))}`}
                        name={itemSelect.eStatus} />
                    </div></InputContainer>
                    <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Login ID: ' /></div><div className='w-3/5 bg-white'><Label className='inputstyle1' name={itemSelect.LoginID} /></div></InputContainer>
                    <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Ngày cập nhật: ' /></div><div className='w-3/5 bg-white'><Label className='inputstyle1' name={moment(itemSelect.Time).format('DD/MM/yyyy HH:mm:ss')} /></div></InputContainer>
                  </div>
                }
              />
            </div>
            {/* Sales Receipt Line*/}
            <TabContent type={0} title={"Danh sách hàng hóa"} params={{ opentab: true, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
              Content={
                <div className="flex flex-wrap items-center w-full p-1 border border-t-0 border-blue-200 max-md:w-screen max-md:pr-0 max-md:py-2">
                  <TransferOrderLine
                    PageRecord={PageRecord}
                    MenuRoles={MenuRoles}
                    parentRow={itemSelect}
                    docNo={itemSelect.No}
                    ResetValueColumn={ResetValueColumn}
                  />
                </div>
              }
            />
          </Tab2>
        ) : null
      }
      {loading === true ? (
          <Loading />
        ) : (null)
      }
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
            <div className="fixed inset-0 z-40 opacity-70"></div>
          </>
        ) : null
      }
    </div>
  );
}