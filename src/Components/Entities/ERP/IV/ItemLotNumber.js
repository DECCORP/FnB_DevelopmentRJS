import { useEffect, useState } from "react";
import HeaderPage from "../../../Views/Menu/HeaderPage";
import { debounce } from "lodash";
import { Loading } from "../../../Common";
import AccessData from "../../../../AccessData/AccessData";
import { Filter } from "../../../Container";
import RowInput from "../../../Views/RowInput/RowInput";

import Notic from "../../../Common/Notic";

import InputSearchList from "../../../Views/RowInput/InputSearchList";
import { BsArrowClockwise, BsInfo } from "react-icons/bs";
import Pagination from "../../../Views/Pagination/Pagination";
import { TableAutomatic } from "../../../Common/TableAutomatic";

export default function ItemLotNumber(props) {
  const codemenu = props.codemenu;
  const scrname = props.scrname;
  const [UserRoles] = useState(props.data.UserRoles);
  const [MenuRoles, setMenuRoles] = useState([]);
  const [idsql] = useState(props.data.tb[0].id);
  const [pwsql] = useState(props.data.tb[0].pw);
  const [PageRecord] = useState(props.data.tb[0].PageRecord);
  // const [userID] = useState(props.data.tb[0].UserID);
  const [notic, setNotic] = useState(null);
  // const [resOrder] = useState(props.data.tb[0].ResponsibilityCenter);
  // const [srcOrder] = useState(props.data.tb[0].SourceCode);
  // const [locationOrder] = useState(props.data.tb[0].LocationCode);
  const handleFilter = async () => {
    try {
      await GetListDef(1)
      
      return { status: 'success' }
    } catch (err) { console.log(err) }
  }

  const [ListSourceCode, setListSourceCode] = useState([]);
  const [ListRespon, setListRespon] = useState([]);
  const [ListLocation, setListLocation] = useState([]);
  const [ListItem, setListItem] = useState([]);

  const HandlerRowInputChange = (value, type, item) => {
    if (parseInt(type) === 501) {
      setFilters(pre => ({
        ...pre,
        FFSourceCode: value
      }));
    }
    if (parseInt(type) === 502) {
      setFilters(pre => ({
        ...pre,
        FFRespon: value
      }));
    }
    if (parseInt(type) === 503) {
      setFilters(pre => ({
        ...pre,
        FFLocation: value
      }));
    }
    if (parseInt(type) === 504) {
      setFilters(pre => ({
        ...pre,
        FFItemNo: value
      }));
    }
  }

  // const handleChangeFilter = (e) => {
  //   const { name, value } = e.target;
  //   setFilters(pre => ({
  //     ...pre,
  //     [name]: value,
  //   }))

  // }

  const [filters, setFilters] = useState({
    FFSourceCode: "",
    FFRespon: "",
    FFLocation: "",
    FFItemNo: "",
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
  // const ResetValueColumn = () => {
  //   setItemSelect([]);
  // }

  const GetListDef = async (p) => {
    setLoading(true);
    let strSQL = `SELECT a.[RowID] RowID,a.[Item No_] ItemNo,a.[Lot No_] LotNo,a.[Location Code] LocationCode,a.[Source Code] SourceCode,a.[Description] Description,a.[Variant Code] VariantCode,a.[Manufacturer Code] ManufacturerCode,a.[Expiration Date] ExpirationDate,a.[Usage %] UsagePer,a.[Status] Status,a.[Created Date] CreatedDate,a.[Quantity] Quantity,a.[Unit of Measure Code] UnitofMeasureCode,a.[Qty_ per Unit of Measure] QtyperUnitofMeasure,a.[Begin Quantity] BeginQuantity,a.[Responsibility Center] ResponsibilityCenter,a.[External Document No_] ExternalDocumentNo,a.[Qty_not Temped] QtynotTemped,a.[Last Date Checked] LastDateChecked,a.[Production Date] ProductionDate,a.[Visa No_] VisaNo,a.[Valued Quantity] ValuedQuantity,a.[Temped] Temped,a.[Vendor Lot No_] VendorLotNo,a.[Experiment Check] ExperimentCheck,a.[Bin Code] BinCode,a.[Entry No_] EntryNo,a.[Openning Entry] OpenningEntry
        ,i.[Name] ItemName,u.[Description] [UnitName]
        FROM [Item Lot Number] a
        LEFT JOIN [Item] i ON a.[Item No_]=i.[No_] 
        OUTER APPLY (
            SELECT TOP 1 * FROM [Item Unit of Measure] m WHERE m.[Item No_] = a.[Item No_] AND m.[Qty_ per Unit of Measure] = 1
        ) m
        LEFT JOIN [Unit of Measure] u ON m.[Code]=u.[Code]
        WHERE 1=1
        ${AccessData.CheckRange(" AND ", "a.[Source Code]", filters.FFSourceCode, 0)}
        ${AccessData.CheckRange(" AND ", "a.[Responsibility Center]", filters.FFRespon, 0)}
        ${AccessData.CheckRange(" AND ", "a.[Location Code]", filters.FFLocation, 0)}
        ${AccessData.CheckRange(" AND ", "a.[Item No_]", filters.FFItemNo, 0)}
      `;       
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


  // const RollBackMainPage = async () =>{
  //   setTabview("g"); 
  //   ResetValueColumn();
  // }

  useEffect(() => {
    (async () => {
      let t = AccessData.CheckRolesUser(UserRoles, codemenu);
      setMenuRoles(t[0]);
      await GetListDef(1);
      let OSc = "";
      if (props.data.tb[0].SourceCode.toString().length > 0) {
        OSc = AccessData.CheckRangeLike(" AND ", "e.Code", props.data.tb[0].SourceCode.toString(), 0);
      }
      let h = await AccessData.GetListSourceCode(idsql, pwsql, OSc);
      if (h) {
        let l = h.value[0];
        setListSourceCode(l);
      }
      OSc = "";
      if (props.data.tb[0].ResponsibilityCenter.toString().length > 0) { OSc = AccessData.CheckRangeLike(" AND ", "e.Code", props.data.tb[0].ResponsibilityCenter.toString(), 0); }
      h = await AccessData.GetListResponsibilityCenter(idsql, pwsql, OSc);
      if (h) {
        let l = h.value[0];
        setListRespon(l);
      }
      OSc = "";
      if (props.data.tb[0].LocationCode.toString().length > 0) { OSc = AccessData.CheckRangeLike(" AND ", "r.Code", props.data.tb[0].LocationCode.toString(), 0); }
      h = await AccessData.GetListLocation(idsql, pwsql, OSc);
      if (h) {
        let l = h.value[0];
        setListLocation(l);
      }
      OSc = "AND v.[VAT Bus_ Posting Group]=N'NOIDIA'";
      h = await AccessData.GetListItem(idsql, pwsql, OSc);
      if (h) {
        let l = h.value[0];
        setListItem(l);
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
                <RowInput valueinput={filters.FFSourceCode} List={ListSourceCode} type={0} params={{
                    readOnly: false, showSearch: true, type: 501, kind: "select",  mode: "",
                    title: "Mã chi nhánh",require:"(*)", bgstyle1: "flex items-center w-full mb-4", bgstyle2: "w-1/3 pl-1", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: ""
                }} HandlerChange={HandlerRowInputChange} />
                <RowInput valueinput={filters.FFRespon} List={ListRespon} type={0} params={{
                    readOnly: false, showSearch: true, type: 502, kind: "select",  mode: "",
                    title: "Mã TTPP",require:"(*)", bgstyle1: "flex items-center w-full mb-4", bgstyle2: "w-1/3 pl-1", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: ""
                }} HandlerChange={HandlerRowInputChange} />   
                <RowInput valueinput={filters.FFLocation} List={ListLocation} type={0} params={{
                    readOnly: false, showSearch: true, type: 503, kind: "select",  mode: "",
                    title: "Mã kho",require:"(*)", bgstyle1: "flex items-center w-full mb-4", bgstyle2: "w-1/3 pl-1", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: ""
                }} HandlerChange={HandlerRowInputChange} />  
                 <RowInput valueinput={filters.FFItemNo} List={ListItem} type={0} params={{
                    readOnly: false, showSearch: true, type: 504, kind: "select", mode: "",
                    title: "Mã hàng hóa",require:"(*)", bgstyle1: "flex items-center w-full mb-4", bgstyle2: "w-1/3 pl-1", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: ""
                }} HandlerChange={HandlerRowInputChange} />  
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
              SumColumn={true}
              indexCol={false}
              FixColumn={0}
              ArrayColumn={{
                Title: ['Mã','Tên hàng hóa','ĐVT','Slg tồn','Mã biến thể','Số lô','Hạn sử dụng','Mã kho','TTPP','Đơn vị'],
                Column: ['ItemNo','ItemName','UnitName','ValuedQuantity','VariantCode','LotNo','ExpirationDate','LocationCode','ResponsibilityCenter','SourceCode'],
                ColumnType: ['','','','n|2','','','d','','',''],
                ColumnClass: ['','','','font-bold','','','','','',''],
                ColumnFormat: ['','','','','','','','','',''],
                ReturnSumColumn: ['','','','ValuedQuantity','','','','','',''],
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