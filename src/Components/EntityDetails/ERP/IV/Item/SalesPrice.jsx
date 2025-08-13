import { useEffect, useState } from 'react';
import { useLocation } from "react-router-dom";
// import * as Icons from 'react-icons/bs';
import { useAppContext } from '../../../../../Context/AppProvider';
// import { TextSearch } from '../../../../Common';
import {
  Body,
  Cell,
  // CellCheckBox,
  // CellDate,
  // CellHighLight,
  // CellNumber,
  Header,
  HeaderCell,
  HeaderRow,
  Row,
  Table,
} from '../../../../Common/Table';
import Pagination from '../../../../Views/Pagination/Pagination';
import AccessData from '../../../../../AccessData/AccessData';
import { strSQLSalePrice } from '../../../../../SQLQueries/BHItemQueries';
import moment from 'moment/moment';
import SalesPriceDelete from '../../../../Features/BHItemSub/SalesPriceDelete';
import SalesPriceAdd from '../../../../Features/BHItemSub/SalesPriceAdd';
import { ListSalesTypeUP } from "../../../../../SQLQueries/BHItemQueries";
import SalesPriceUpdate from '../../../../Features/BHItemSub/SalesPriceUpdate';
import InputSearchList from '../../../../Views/RowInput/InputSearchList';
import { TableAutomatic } from '../../../../Common/TableAutomatic';
function SalesPrice({ ItemNo, MenuRoles, parentRow }) {
  const { setLoading } = useAppContext();
  const location = useLocation();

  const {
    id: idsql,
    pw: pwsql,
    //UserID: userID,
    PageRecord: PageRecord,

  } = location.state.params.tb[0];
  //const [textSearch, setTextSearch] = useState('');
  const [Page, setPage] = useState(1);
  const [listItem, setListItem] = useState([]);
  const [listItemFilter, setListItemFilter] = useState([]);
  const [frRecord, setFrRecord] = useState(0);
  const [toRecord, setToRecord] = useState(0);
  const [ListRecord, setListRecord] = useState(0);
  const [itemSelect, setItemSelect] = useState([]);

  const ClickRow = (item) => {
    setItemSelect([]);
    if (itemSelect === item) {
      setItemSelect([]);
    } else {
      setItemSelect(item);
    }
  };

  const GetListItem = async (p, ItemNo) => {
    setLoading(true);
    //setTextSearch('');
    let sql = strSQLSalePrice(ItemNo);
    let h = await AccessData.GetDataTable(idsql, pwsql, sql);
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
      );
      setListItem(list); 
      setListItemFilter(list2);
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

  // const searchList = (e) => {
  //   const text = e.target.value;
  //   setTextSearch(text);
  //   let fp = Page - 1;
  //   if (text) {
  //     const newData = listItem.filter((item) => {
  //       let te = ';';
  //       Object.keys(item).forEach((x) => {
  //         te += item[x] + ';';
  //       });
  //       te = te.toString().toLowerCase();
  //       let textData = text.replaceAll('%', '.*').toLowerCase();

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
  const HandlerPagination = (p, itemlist, type) => {
    if (type === 0) {
      NextPreviousList(p);
    }
  };
  useEffect(() => {
    (async () => {
      await GetListItem(1, ItemNo);
    })();
  }, []);

  return (
    <>
      <div className="flex flex-wrap w-screen items-center cursor-pointer py-1">
        {parentRow && parentRow.Status < 2 ?
          <SalesPriceAdd
            GetListItem={GetListItem}
            Page={Page}
            listDef={listItem}
            parentRow={parentRow} />
          : <></>}
        {itemSelect && itemSelect.RowID >0 && parentRow && parentRow.Status < 2 ?
          <SalesPriceUpdate
            GetListItem={GetListItem}
            Page={Page}
            listDef={listItem}
            parentRow={parentRow}
            itemSelect={itemSelect} />
          : <></>}
        {itemSelect && itemSelect.RowID >0 && parentRow && parentRow.Status < 2 ?
          <SalesPriceDelete
            GetListItem={GetListItem}
            Page={Page}
            listDef={listItem}
            parentRow={parentRow}
            itemSelect={itemSelect} />
          : <></>}

        <div className="flex ml-auto">
                  <InputSearchList type={0} listDef={listItem} setListDefFilter={setListItemFilter} PageF={Page}
                                  setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
          {/* <TextSearch1 value={textSearch} onChange={searchList} /> */}
        </div>
      </div>
      <div className="h-[300px] w-screen overflow-auto pb-1">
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
            Title: ['Loại giá bán','Nhóm giá bán','Đơn vị tính','Đơn giá','Ngày áp dụng','Ngày kết thúc','Người cập nhật','Ngày cập nhật'],
            Column: ['SalesType','SalesCode','UOMName','UnitPrice','StartingDate','EndingDate','LoginID','LastDateModified'],
            ColumnType: ['','','','n|2','d','d','','dt'],
            ColumnClass: ['','','','font-bold','','','',''],
            ColumnFormat: ['','','','','','','',''],
            ReturnSumColumn: ['','','','','','','',''],
            ColumnLookup: ['SalesType'],
            ListLookup: [ListSalesTypeUP]
          }}
           ArrayStyleRow={{
            Column: [">" + parentRow.Status, ">" + parentRow.Status, ">" + parentRow.Blocked],
            Logic: ["=", "=", "="],
            ValueLogic: [2, 104, 1],
            Style: ["trSt2", "trDeleted", "trDeleted"]
          }}
        />
      </div>
      <div className="flex flex-wrap w-screen items-center py-1">
        <div className="flex ml-auto">
          <Pagination
            type={0}
            HandlerPagination={HandlerPagination}
            listpage={{
              Listtype: 0,
              List: listItem,
              ListRecord: ListRecord,
              frRecord: frRecord,
              toRecord: toRecord,
              PageF: Page,
            }}
            params={{ bgstyle1: '', bgstyle2: '', bgstyle3: '', bgstyle4: '' }}
          />
        </div>
      </div>
    </>
  );
}

export default SalesPrice;
