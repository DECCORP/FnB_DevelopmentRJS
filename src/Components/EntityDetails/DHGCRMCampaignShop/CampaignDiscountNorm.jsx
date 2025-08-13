import { useEffect, useState } from "react";
// import { debounce } from "lodash";
// import Label from "../../Common/Label";
// import * as Icons from "react-icons/bs";
// import {
//   Body,
//   Cell,
//   Header,
//   HeaderCell,
//   HeaderRow,
//   Row,
//   Table,
// } from "../../Common/Table";
import AccessData from "../../../AccessData/AccessData";
//import ReadDiscountNorm from "../../Features/DiscountNorm/ReadDiscountNorm";
//import TextSearch from "../../Common/TextSearch";
import DiscountNormAddNew from "../../Features/DiscountNorm/DiscountNormAddNew";
import DiscountNormUpdate from "../../Features/DiscountNorm/DiscountNormUpdate";
import DiscountNormDelete from "../../Features/DiscountNorm/DiscountNormDelete";
import InputSearchList from "../../Views/RowInput/InputSearchList";
import Pagination from "../../Views/Pagination/Pagination";
import { TableAutomatic } from "../../Common/TableAutomatic";

function CampaignDiscountNorm({
  idsql,
  pwsql,
  userID,
  PageRecord,
  MenuRoles,
  setLoading,
  parentRow,
  docNo,
  block,
}) {
  //const [textSearch, setTextSearch] = useState("");
  const [Page, setPage] = useState(1);
  const [listItem, setListItem] = useState([]);
  const [listItemFilter, setListItemFilter] = useState([]);
  const [frRecord, setFrRecord] = useState(0);
  const [toRecord, setToRecord] = useState(0);
  const [ListRecord, setListRecord] = useState(0);
  const [itemSelect, setItemSelect] = useState({});
  const tb = "Discount Norm";
  


  const ClickRow = (item) => {
    if (itemSelect === item) {
      setItemSelect([]);
    } else {
      setItemSelect(item);
    }
  };

  const GetListDiscountNorm = async (p, docno) => {
    setLoading(true);
    //setTextSearch("");
    let strSQL = `SELECT a.RowID, a.[No_] [No], a.[Sales Off Percent] [SalesOffPercent], a.[Min Turnover] [MinTurnover], a.[Max Turnover] [MaxTurnover], 
      a.[Quantity Group] [QuantityGroup], a.Type, b.Description TypeDesc, a.[Gif Code] [GifCode], a.[Unit of Measure] [UnitofMeasure], a.[Contract_Progress%] [ContractProgress],
      a.Status, c.Description StatusDesc,
      (SELECT TOP 1 CASE when f.[Type] = 1 then (SELECT i.[Name] [Name] FROM [Item] i WHERE i.[No_] = a.[Gif Code]) 
        else (SELECT g.[Description] [Name] FROM [Gif Group] g WHERE g.[Code] = a.[Gif Code]) end FROM [Discount Norm] f WHERE f.[RowID] = a.[RowID]) FGifName
      FROM [${tb}] a WITH(Nolock)
      LEFT JOIN [DataIntLookup] b WITH(Nolock) ON a.Type = b.Code AND b.Type =60 AND b.YourReference = 'typeDiscountNorm' 
      LEFT JOIN [DataIntLookup] c WITH(Nolock) ON a.Status = c.Code AND c.Type =61 AND c.YourReference = 'statusDiscountNorm'
      WHERE a.[Campaign No_] = N'${docno}'`;
    let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
    if (h) {
      let list = h.value[0];
      let fp = 0;
      if (p <= 1) {
        fp = 0;
        setPage(1);
      } else {
        fp = p - 1;
        setPage(p);
      }

      let list2 = list.filter(
        (item, i) => i >= fp * PageRecord && i < PageRecord * p
      ); //The list is displayed
      setListItem(list); //full list
      setListItemFilter(list2); //the list is displayed
      setListRecord(list.length); // length of the list
      setFrRecord(parseInt(fp * PageRecord + 1)); //index of first element
      let tr = parseInt(PageRecord * p);
      if (tr > list.length) {
        tr = list.length;
      }
      setToRecord(tr); // index of last element
    }
    setLoading(false);
  };

  const NextPreviousList = (p) => {
    setLoading(true);
    let fp = p - 1;
    if (PageRecord * p > listItem.length) {
      fp = Math.ceil(listItem.length / PageRecord) - 1;
      p = listItem.length / PageRecord;
    }
    if (fp < 0) {
      fp = 0;
      p = 1;
    }
    setPage(p);
    let list2 = listItem.filter(
      (item, i) => i >= fp * PageRecord && i < PageRecord * p
    );
    setListItemFilter(list2);
    setFrRecord(parseInt(fp * PageRecord + 1));
    let tr = parseInt(PageRecord * p);
    if (tr > listItem.length) {
      tr = listItem.length;
    }
    setToRecord(tr);
    setLoading(false);
  };
  const HandlerPagination = (p,itemlist,type) => {
        if(type===0){
            NextPreviousList(p);
        } 
    }

  // const searchList = (e) => {
  //   const text = e.target.value;
  //   setTextSearch(text);
  //   let fp = Page - 1;
  //   if (text) {
  //     const newData = listItem.filter((item) => {
  //       let te = ";";
  //       Object.keys(item).forEach((x) => {
  //         te += item[x] + ";";
  //       });
  //       te = te.toString().toLowerCase();
  //       let textData = text.replaceAll("%", ".*").toLowerCase();

  //       let regex = new RegExp(textData);
  //       return regex.test(te) === true;
  //     });
  //     setListItemFilter(newData);
  //     setListRecord(newData.length);
  //     setFrRecord(parseInt(fp * PageRecord + 1));
  //     let tr = parseInt(PageRecord * Page);
  //     if (tr > newData.length) {
  //       tr = newData.length;
  //     }
  //     setToRecord(tr);
  //   } else {
  //     setListItemFilter(listItem);
  //     setListRecord(listItem.length);
  //     setFrRecord(parseInt(fp * PageRecord + 1));
  //     let tr = parseInt(PageRecord * Page);
  //     if (tr > listItem.length) {
  //       tr = listItem.length;
  //     }
  //     setToRecord(tr);
  //   }
  // };

  useEffect(() => {
    (async () => {
      await GetListDiscountNorm(1, docNo);
    })();
  }, [docNo,parentRow]);

  return (
    <>
      {/* Title */}
      {/* Features */}
      <div className="flex flex-wrap w-screen items-center cursor-pointer py-1">
        {/* <div
          className="divbutonH bg-[#0F3ED5]"
          title="Reload dữ liệu"
          onClick={debounce(() => {
            GetListDiscountNorm(1, docNo);
          }, 500)}
        >
          <Icons.BsArrowClockwise size={18} color="#fff" />
        </div> */}
        {block < 2 ?
          <DiscountNormAddNew
            GetListItem={GetListDiscountNorm}
            Page={Page}
            //itemSelect={itemSelect}
            //listDef={listItem}
            docNo={docNo}
            //block={block}
          //ResetValueColumn={ResetValueColumn}
          />
          : <></>}
        {block < 2 && itemSelect && itemSelect.RowID > 0 ?
          <DiscountNormUpdate
            GetListItem={GetListDiscountNorm}
            Page={Page}
            itemSelect={itemSelect}
            //listDef={listItem}
            docNo={docNo}
          //block={block}
          //ResetValueColumn={ResetValueColumn}
          />
          : <></>}
        {block < 2 && itemSelect && itemSelect.RowID > 0 ?
          <DiscountNormDelete
            GetListItem={GetListDiscountNorm}
            Page={Page}
            itemSelect={itemSelect}
            //listDef={listItem}
            docNo={docNo}
          //block={block}
          //ResetValueColumn={ResetValueColumn}
          />
          : <></>}
        {/* {parseInt(itemSelect.RowID) > 0 &&
        (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
          <ReadDiscountNorm itemSelect={itemSelect} campaignNo={docNo} />
        ) : null} */}

        <div className="flex ml-auto">
                      <InputSearchList type={0} listDef={listItem} setListDefFilter={setListItemFilter} PageF={Page}
                                                setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
          {/* <TextSearch1 value={textSearch} onChange={searchList} /> */}
        </div>
      </div>
      <div className="h-[200px] w-screen overflow-auto my-1">
        <TableAutomatic
          List={listItem}
          ListFilter={listItemFilter}
          ClickRow={ClickRow}
          RowSelect={itemSelect}
          ColumnKey={"RowID"}
          SumColumn={false}
          indexCol={false}
          FixColumn={0}
          ArrayColumn={{
            Title: ['Thứ tự','Giảm giá (%)','Doanh số tối thiểu','Doanh số tối đa','Loại quà tặng','Quà tặng theo mức CK','Tên quà tặng','Slg nhóm quà tặng','ĐVT','Slg quà tặng'],
            Column: ['No','SalesOffPercent','MinTurnover','MaxTurnover','TypeDesc','GifCode','FGifName','QuantityGroup','UnitofMeasure','ContractProgress'],
            ColumnType: ['','n|2','n|2','n|2','','','','n|2','','n|2'],
            ColumnClass: ['','','','','','','','','',''],
            ColumnFormat: ['','','','','','','','','',''],
            ReturnSumColumn: ['','','','','','','','','',''],
            ColumnLookup: [],
            ListLookup: []
          }}
          ArrayStyleRow={{
            Column: ['>'+parentRow.Block,'>'+parentRow.Block,'>'+parentRow.Block,'>'+parentRow.Block,'>'+parentRow.Block],
            Logic: ['=', '=', '=', '=', '='],
            ValueLogic: [3, 2, 100, 404, 104],
            Style: ['trSt2', 'trSt3', 'trSt100', 'trDeleted', 'trDeleted']
          }}
        /> 

      </div>
      <div className="flex flex-wrap w-screen items-center py-1">
        <div className='flex ml-auto'>
          <Pagination type={0} HandlerPagination={HandlerPagination} listpage={{ Listtype: 0, List: listItem, ListRecord: ListRecord, frRecord: frRecord, toRecord: toRecord, PageF: Page }} params={{ bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "" }} />
        </div>
      </div>


    </>
  );
}

export default CampaignDiscountNorm;
