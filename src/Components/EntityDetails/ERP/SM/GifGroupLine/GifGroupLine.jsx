import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Pagination from "../../../../Views/Pagination/Pagination";
import AccessData from "../../../../../AccessData/AccessData";
import InputSearchList from "../../../../Views/RowInput/InputSearchList";
import { TableAutomatic } from "../../../../Common/TableAutomatic";
import { useAppContext } from "../../../../../Context/AppProvider";
import GifGroupLineAddNew from "../../../../Features/ERP/SM/GifGroupLine/GifGroupLineAddNew";
import GifGroupLineDelete from "../../../../Features/ERP/SM/GifGroupLine/GifGroupLineDelete";
import GifGroupLineUpdate from "../../../../Features/ERP/SM/GifGroupLine/GifGroupLineUpdate";
function GifGroupLine({ PageRecord, docNo,  parentRow }) {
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
      let strSQL = `SELECT a.[Discount Type] [DiscountType],a.[Discount Quantity] [DiscountQuantity],a.[Disc_ Line Discount %] [DiscLine Discount],
                a.[Disc_ Item No_] DiscItemNo,a.[Commission %] Commission,a.[Disc_ Unit of Measure] DiscUnitofMeasure,a.[Disc_ Location Code] DiscLocationCode,
                a.[Document No_] DocumentNo,a.[RowID],i.[Name],u.[Description] [UOMName]
                FROM [${tb}] a LEFT JOIN [Item] i ON a.[Disc_ Item No_]=i.[No_] LEFT JOIN [Unit of Measure] u ON a.[Disc_ Unit of Measure]=u.[Code]
                WHERE a.[Document No_]=N'${doc}'
                ORDER BY a.[RowID];`;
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

  const tb = "Sales Item Discount";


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
        {parentRow && parseInt(parentRow.RowID) > 0 && parseInt(parentRow.Blocked) === 0 ? (
          <GifGroupLineAddNew
            GetListDef={GetListDef}
            parentRow={parentRow}
            docNo={docNo}
            listDef={listDef}
            PageF={Page}
          />
        ) : (null)}        
        {itemSelect && parseInt(itemSelect.RowID) > 0 && parseInt(parentRow.Blocked) === 0 ? (
          <GifGroupLineUpdate
            GetListDef={GetListDef}
            itemSelect={itemSelect}
            setItemSelect={setItemSelect}
            listDef={listDef}
            docNo={docNo}
            PageF={Page}
          />
        ) : (null)}
        {itemSelect && parseInt(itemSelect.RowID) > 0 && parseInt(parentRow.Blocked) === 0 ? (
          <GifGroupLineDelete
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
      <div className="h-[400px] w-screen overflow-auto pb-1">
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
            Title: ['Mã','Tên','ĐVT','Số lượng CK'],
            Column: ['DiscItemNo','Name','UOMName','DiscountQuantity'],
            ColumnType: ['','','','n|2'],
            ColumnClass: ['','','',''],
            ColumnFormat: ['','','',''],
            ReturnSumColumn: ['','','',''],
            ColumnLookup: [],
            ListLookup: []
          }}
          ArrayStyleRow={{
            Column: ['Blocked', 'Blocked', 'Blocked'],
            Logic: ['=', '=', '='],
            ValueLogic: [1, 104, 404],
            Style: ['trDeleted', 'trDeleted', 'trDeleted']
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

export default GifGroupLine;
