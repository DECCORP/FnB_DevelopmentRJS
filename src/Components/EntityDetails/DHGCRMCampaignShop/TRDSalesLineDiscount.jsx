import { useEffect, useState } from "react";
// import { debounce } from "lodash";
//import Label from "../../Common/Label";
// import * as Icons from "react-icons/bs";
// import {
//   Body,
//   Cell,
//   CellCheckBox,
//   Header,
//   HeaderCell,
//   HeaderRow,
//   Row,
//   Table,
// } from "../../Common/Table";
import AccessData from "../../../AccessData/AccessData";
// import ReadSalesLineDiscount from "../../Features/SalesLineDiscount/ReadSalesLineDiscount";
// import TextSearch from "../../Common/TextSearch";
import TRDSalesLineDiscountAddNew from "../../Features/ERP/SM/TRDSalesLineDiscount/TRDSalesLineDiscountAddNew";
import TRDSalesLineDiscountUpdate from "../../Features/ERP/SM/TRDSalesLineDiscount/TRDSalesLineDiscountUpdate";
import TRDSalesLineDiscountDelete from "../../Features/ERP/SM/TRDSalesLineDiscount/TRDSalesLineDiscountDelete";
import InputSearchList from "../../Views/RowInput/InputSearchList";
import Pagination from "../../Views/Pagination/Pagination";
import { TableAutomatic } from "../../Common/TableAutomatic";

function TRDSalesLineDiscount({
  idsql,
  pwsql,
  PageRecord,
  MenuRoles,
  parentRow,
  setLoading,
  //setSLDGifCode,
  docNo,
  block,
}) {
  //const [textSearch, setTextSearch] = useState("");
  const [listItem, setListItem] = useState([]);
  const [listItemFilter, setListItemFilter] = useState([]);
  const [Page, setPage] = useState(1);
  const [frRecord, setFrRecord] = useState(0);
  const [toRecord, setToRecord] = useState(0);
  const [ListRecord, setListRecord] = useState(0);
  const [itemSelect, setItemSelect] = useState({});

  const GetListSalesLineDiscount = async (p, docno) => {
    setLoading(true);
    //setTextSearch("");
    let strSQL = `SELECT a.RowID, a.[Item Code] [ItemCode], i.Name ItemName, a.[Minimum Quantity] [MinimumQuantity], a.[Unit of Measure Code] [UnitofMeasureCode], a.[Gif Type] [GifType], b.Description GifTypeDesc, a.[Gif Code] [GifCode], a.[Gif Quantity] [GifQuantity], a.[Gif UOM] [GifUOM], a.[Line Discount %] [LineDiscount], a.combo,
      g.[Name] FGifName, f.[Description] FGifGroupName, u.[Description] [UOMName], v.[Description] [GiftUOMName]
      FROM [Sales Line Discount] a WITH(Nolock)
      LEFT JOIN [DataIntLookup] b WITH(Nolock) ON a.[Gif Type] = b.Code AND b.Type =62 AND b.YourReference = 'giftype'
      LEFT JOIN [Item] i WITH(Nolock) ON a.[Item Code] = i.[No_]
      LEFT JOIN [Item] g ON g.[No_] = a.[Gif Code]
      LEFT JOIN [Gif Group] f ON f.[Code] = a.[Gif Code]
      LEFT JOIN [Unit Of Measure] u ON a.[Unit of Measure Code]=u.[Code]
      LEFT JOIN [Unit Of Measure] v ON a.[Gif UOM]=v.[Code]
      WHERE a.[Sales Code] = N'${docno}' 
    `;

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

  const ClickRow = (item) => {
    if (itemSelect === item) {
      setItemSelect([]);
      //setSLDGifCode("");
    } else {
      setItemSelect(item);
      //setSLDGifCode(item.GifCode);
    }
  };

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
  useEffect(() => {
    (async () => {
      await GetListSalesLineDiscount(1, docNo);
    })();
  }, [docNo,parentRow]);

  return (
    <>      
      <div className="flex flex-wrap w-screen items-center cursor-pointer py-1">
        {/* <div
          className="divbutonH bg-[#0F3ED5]"
          title="Reload dữ liệu"
          onClick={debounce(() => {
            GetListSalesLineDiscount(1, docNo);
          }, 500)}
        >
          <Icons.BsArrowClockwise size={18} color="#fff" />
        </div> */}

        {/* {parseInt(itemSelect.RowID) > 0 &&
        docNo !== "" &&
        (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
          <ReadSalesLineDiscount itemSelect={itemSelect} campaignNo={docNo} />
        ) : null} */}
        {block < 2 ?
          <TRDSalesLineDiscountAddNew
            GetListItem={GetListSalesLineDiscount}
            Page={Page}
            //itemSelect={itemSelect}
            listSalesLineDiscount={listItem}
            docNo={docNo}
            //block={block}
          //ResetValueColumn={ResetValueColumn}
          />
          : <></>}

        {block < 2 && itemSelect && itemSelect.RowID > 0 ?
          <TRDSalesLineDiscountUpdate
            GetListItem={GetListSalesLineDiscount}
            Page={Page}
            itemSelect={itemSelect}
            listSalesLineDiscount={listItem}
            docNo={docNo}
          //block={block}
          //ResetValueColumn={ResetValueColumn}
          />
          : <></>}
        {block < 2 && itemSelect && itemSelect.RowID > 0 ?
          <TRDSalesLineDiscountDelete
            GetListItem={GetListSalesLineDiscount}
            Page={Page}
            itemSelect={itemSelect}
            //listDef={listItem}
            docNo={docNo}
          //block={block}
          //ResetValueColumn={ResetValueColumn}
          />
          : <></>}
        <div className="flex ml-auto">
                  <InputSearchList type={0} listDef={listItem} setListDefFilter={setListItemFilter} PageF={Page}
                                            setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
          {/* <TextSearch1 value={textSearch} onChange={searchList} /> */}
        </div>
      </div>
      <div className="h-[200px] w-screen overflow-auto my-1">
        <TableAutomatic
          List={listItemFilter}
          ListFilter={listItem}
          ClickRow={ClickRow}
          RowSelect={itemSelect}
          ColumnKey={"RowID"}
          SumColumn={false}
          indexCol={false}
          FixColumn={0}
          ArrayColumn={{
            Title: ['Mã hàng hóa','Tên hàng hóa','Số lượng tối thiểu','ĐVT','Loại quà tặng','Quà tặng','Tên quà tặng','Số lượng quà tặng','ĐVT','Giảm giá (%)','Combo'],
            Column: ['ItemCode','ItemName','MinimumQuantity','UOMName','GifTypeDesc','GifCode','FGifName','GifQuantity','GiftUOMName','LineDiscount','combo'],
            ColumnType: ['','','n|2','','','','','n|2','','n|2','checkbox|1'],
            ColumnClass: ['','','','','','','','','','',''],
            ColumnFormat: ['','','','','','','','','','',''],
            ReturnSumColumn: ['','','','','','','','','','',''],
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

export default TRDSalesLineDiscount;
