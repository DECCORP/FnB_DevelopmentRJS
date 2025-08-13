import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Pagination from "../../../../Views/Pagination/Pagination";
import AccessData from "../../../../../AccessData/AccessData";
import InputSearchList from "../../../../Views/RowInput/InputSearchList";
import { TableAutomatic } from "../../../../Common/TableAutomatic";
import { useAppContext } from "../../../../../Context/AppProvider";
//import MMLineAddNew from "../../../../Features/ERP/SM/MobileMasterKPIsLine/MMLineAddNew";
import MMLineUpdate from "../../../../Features/ERP/SM/MobileMasterKPIsLine/MMLineUpdate";
import MMLineDelete from "../../../../Features/ERP/SM/MobileMasterKPIsLine/MMLineDelete";
import MMLineMultiAddNew from "../../../../Features/ERP/SM/MobileMasterKPIsLine/MMLineMultiAddNew";
function MobileMasterKPIsLine({ PageRecord, docNo,  parentRow,readOnly }) {
  const { id, pw } = useLocation().state.params.tb[0];
  const [Page, setPage] = useState(1);
  const {setLoading} = useAppContext();
  const [listDef, setListDef] = useState([]);
  const [listDefFilter, setListDefFilter] = useState([]);
  const [frRecord, setFrRecord] = useState(0);
  const [toRecord, setToRecord] = useState(0);
  const [ListRecord, setListRecord] = useState(0);
  const [itemSelect, setItemSelect] = useState([]);


  const ClickRow = (item) => {
    if (itemSelect === item) {
      setItemSelect([]);
    } else {
      setItemSelect(item);
    }
  };

  const GetListDef = async (p, doc) => {
    setLoading(true);
      let strSQL = `SELECT a.[RowID] RowID
              ,a.[Document No_] DocumentNo
              ,a.[Version] Version
              ,a.[Line No_] [LineNo]
              ,a.[Description] Description
              ,a.[Salesperson Code] SalespersonCode
              ,a.[Salesperson Name] SalespersonName
              ,a.[Salesperson Regency] SalespersonRegency
              ,a.[KPIs Type] KPIsType
              ,a.[KPIs] KPIs
              ,a.[Actual KPIs] ActualKPIs
              ,a.[Percent KPIs] PercentKPIs
              ,a.[Marks KPIs] MarksKPIs
              ,a.[Blocked] Blocked
              ,a.[Status] Status
              ,a.[UserID] UserID
              ,a.[Last Date Modified] LastDateModified
              ,a.[Last User Modified] LastUserModified
              ,e.[Description] KPIsName
            FROM [${tb}] a 
            LEFT JOIN [DataIntLookup] e ON a.[KPIs Type] = e.[Code] AND e.[type] = 1 and e.[YourReference] = 'dmskpis'
            WHERE a.[Document No_]=N'${doc}'
            ORDER BY a.[Salesperson Code],a.[KPIs Type],a.[RowID];`;
    let h = await AccessData.GetDataTable(id, pw, strSQL);
    if (h) {
      let list = h.value[0];
      let fp = 0;
      if (p <= 1) { fp = 0; setPage(1); } else { fp = p - 1;  setPage(p); }

      let list2 = list.filter(
        (item, i) => i >= fp * PageRecord && i < PageRecord * p
      );
      setListDef(list); //full list
      setListDefFilter(list2); //the list is displayed
      setListRecord(list.length); // length of the list
      setFrRecord(parseInt(fp * PageRecord + 1)); //index of first element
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
    setPage(p);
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

  const tb = "Mobile Master KPIs Line";


  const HandlerPagination = (p, itemlist, type) => {
    if (type === 0) {
      NextPreviousList(p);
    }
  };


  

  useEffect(() => {
    (async () => {
      await GetListDef(1, docNo);

    })();
  }, [parentRow,docNo]);
  return (
    <>
      <div className="flex flex-wrap items-center w-screen py-1 cursor-pointer">
        {parentRow && parseInt(parentRow.RowID) > 0  && readOnly===false ? (
          <MMLineMultiAddNew
            GetListDef={GetListDef}
            parentRow={parentRow}
            docNo={docNo}
            listDef={listDef}
            PageF={Page}
          />
        ) : (null)}        
        {itemSelect && parseInt(itemSelect.RowID) > 0 && readOnly===false ? (
          <MMLineUpdate
            GetListDef={GetListDef}
            itemSelect={itemSelect}
            setItemSelect={setItemSelect}
            listDef={listDef}
            docNo={docNo}
            PageF={Page}
          />
        ) : (null)}
        {itemSelect && parseInt(itemSelect.RowID) > 0  && readOnly===false ? (
          <MMLineDelete
            GetListDef={GetListDef}
            itemSelect={itemSelect}
            setItemSelect={setItemSelect}
            docNo={docNo}
            PageF={Page}
          />
        ) : (null)}
        <div className="flex ml-auto">
          <InputSearchList type={0} listDef={listDef} setListDefFilter={setListDefFilter} PageF={Page}
            setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading} />
        </div>
      </div>
      <div className="h-[500px] w-screen overflow-auto pb-1">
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
            Title: ['Mã','Tên','KPIs','Chỉ tiêu','Ghi chú','Người tạo','Người cập nhật','Ngày cập nhật'],
            Column: ['SalespersonCode','SalespersonName','KPIsName','KPIs','Description','UserID','LastUserModified','LastDateModified'],
            ColumnType: ['','','','n|0','','','','dt'],
            ColumnClass: ['','','','bg-orange-100 font-bold','','','',''],
            ColumnFormat: ['','','','','','','',''],
            ReturnSumColumn: ['','','','','','','',''],
            ColumnLookup: [],
            ListLookup: []
          }}
          ArrayStyleRow={{
            Column: ['>' + parentRow.Status, '>' + parentRow.Status, '>' + parentRow.Status, '>' + parentRow.Status, '>' + parentRow.Status, '>' + parentRow.Blocked],
            Logic: ['=', '=', '=', '=', '=', '='],
            ValueLogic: [2, 3, 4, 5, 104, 1],
            Style: ['trSt2', 'trSt3', 'trSt4', 'trSt100', 'trDeleted', 'trDeleted']
          }}
        /> 
      </div>
      <div className="flex flex-wrap items-center w-screen py-1">
        <div className="flex ml-auto">
          <Pagination
            type={0}
            HandlerPagination={HandlerPagination}
            listpage={{
              Listtype: 0,
              List: listDef,
              ListRecord: ListRecord,
              frRecord: frRecord,
              toRecord: toRecord,
              PageF: Page,
            }}
            params={{ bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "" }}
          />
        </div>
      </div>
    </>
  );
}

export default MobileMasterKPIsLine;
