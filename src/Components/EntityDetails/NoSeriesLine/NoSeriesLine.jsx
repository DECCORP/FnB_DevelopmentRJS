import { useEffect, useState } from "react";
// import { debounce } from "lodash";
// import * as Icons from "react-icons/bs";
import { useLocation } from "react-router-dom";
import InputSearchList from "../../Views/RowInput/InputSearchList";
import { TableAutomatic } from "../../Common/TableAutomatic";
import Pagination from "../../Views/Pagination/Pagination";
import AccessData from "../../../AccessData/AccessData";
import { useAppContext } from "../../../Context/AppProvider";
import NoSeriesLineAdd from "../../Features/NoSeriesLine/NoSeriesLineAdd";
import NoSeriesLineDelete from "../../Features/NoSeriesLine/NoSeriesLineDelete";
import NoSeriesLineUpdate from "../../Features/NoSeriesLine/NoSeriesLineUpdate";

function NoSeriesLine({ ColumnName, docNo}) {
  const { id, pw,PageRecord } = useLocation().state.params.tb[0];
  const { setLoading } = useAppContext();
  //const [textSearch, setTextSearch] = useState("");
  const [Page, setPage] = useState(1);
  const [listItem, setListItem] = useState([]);
  const [listItemFilter, setListItemFilter] = useState([]);
  const [frRecord, setFrRecord] = useState(0);
  const [toRecord, setToRecord] = useState(0);
  const [ListRecord, setListRecord] = useState(0);
  //const [itemSelectLine, setItemSelectLine] = useState({});

  const GetListItem = async (p, docNo) => {
    setLoading(true);
    let strSQL = `SELECT a.[Series Code] SeriesCode
                        ,a.[Code] Code
                        ,a.[Starting No_] StartingNo
                        ,a.[Ending No_] EndingNo
                        ,a.[Warning No_] WarningNo
                        ,a.[Increment-by No_] IncrementbyNo
                        ,a.[Last No_ Used] LastNoUsed
                        ,a.[Proposal No_] ProposalNo
                        ,a.[Open] [Open]
                        ,a.[Last Date Used] LastDateUsed
                        ,a.[Ext_ Last No_ Used] ExtLastNoUsed
                        ,a.[Ext_ Starting No_] ExtStartingNo
                        ,a.[Ext_ Increment-by No_] ExtIncrementbyNo
                        ,a.[Source Code] SourceCode
                        ,a.[Description] Description
                        ,a.[Responsibility Center] ResponsibilityCenter
                        ,a.[Location Code] LocationCode
                        ,a.[Default Customer] DefaultCustomer
                        ,a.[UserID] UserID
                        ,a.[From Date] FromDate
                        ,a.[To Date] ToDate
                        ,a.[Type] Type
                        ,a.[AllowEdit] AllowEdit
                        ,a.[RowID] RowID
                        ,a.[Bank Account] BankAccount
                        ,a.[Category Code] CategoryCode
                        ,a.[Diameter] Diameter
                        ,a.[Height] Height
                        ,a.[Length] Length
                        ,a.[Sub Group Code] SubGroupCode
                        ,a.[Surface] Surface
                        ,a.[Width] Width
                    FROM [No_ Series Line] a
                    WHERE a.[Series Code]=N'${docNo}' ORDER BY a.[RowID];`;

    let h = await AccessData.GetDataTable(id, pw, strSQL);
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
      setListItem(list); //full list
      setListItemFilter(list2); //the list is displayed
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

  const HandlerPagination = (p, itemlist, type) => {
    if (type === 0) {
      NextPreviousList(p);
    }
  };
  const [itemSelectLine, setItemSelectLine] = useState({});
  const ResetValueColumn = () => {
    setItemSelectLine([]);
  };

  const ClickRow = (item) => {
    if (itemSelectLine === item) {
      setItemSelectLine([]);
    } else {
      setItemSelectLine(item);
    }
  };
  
  useEffect(() => {
    (async () => {
      await GetListItem(1, docNo);
      setItemSelectLine([]);
    })();
  }, [docNo,ColumnName]);
  return (
    <>
      <div className={`flex flex-wrap w-full py-1 px-1`}>
        <div className="flex flex-wrap w-full bg-[#fff] overflow-x-hidden py-1">
          <div className="flex flex-wrap w-full items-center">            
            <NoSeriesLineAdd
              GetListItem={GetListItem}
              Page={Page}
              GetListDef={GetListItem}
              ColumnName={ColumnName}
              ColumnValue={docNo}
            />
            {itemSelectLine && parseInt(itemSelectLine.RowID) > 0 ? (
              <NoSeriesLineUpdate
                ResetValueColumn={ResetValueColumn}
                GetListItem={GetListItem}
                Page={Page}
                GetListDef={GetListItem}
                ColumnName={ColumnName}
                ColumnValue={docNo}
                itemSelect={itemSelectLine}
              />
            ) : null}
            {itemSelectLine && parseInt(itemSelectLine.RowID) > 0 ? (
              <NoSeriesLineDelete
              ResetValueColumn={ResetValueColumn}
                GetListDef={GetListItem}
                PageF={Page}
                itemSelect={itemSelectLine}
              />
            ) : null}
            <div className="flex ml-auto">
              <InputSearchList type={0} listDef={listItem} setListDefFilter={setListItemFilter} PageF={Page}
                setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
            </div>
          </div>
          <div className="h-[380px] w-screen overflow-auto mt-1">
            <TableAutomatic
              List={listItem}
              ListFilter={listItemFilter}
              ClickRow={ClickRow}
              RowSelect={itemSelectLine}
              ColumnKey={"RowID"}
              SumColumn={false}
              indexCol={true}
              FixColumn={2}
              ArrayColumn={{
                Title: ['Code', 'Diễn giải', 'Chi nhánh', 'TTPP', 'Kho', 'Ký tự bắt đầu', 'Tăng theo số', 'Số đã dùng', 'Số kết thúc', 'Khóa', 'Type', 'AllowEdit'],
                Column: ['Code', 'Description', 'SourceCode', 'ResponsibilityCenter', 'LocationCode', 'StartingNo', 'IncrementbyNo', 'LastNoUsed', 'EndingNo', 'Open', 'Type', 'AllowEdit'],
                ColumnType: ['', '', '', '', '', '', 'n|0', 'n|0', 'n|0', 'n|0', 'n|0', 'n|0'],
                ColumnClass: ['left-[40px] min-w-20 max-w-20', 'left-[120px]', '', '', '', '', '', '', '', '', '', ''],
                ColumnFormat: ['', '', '', '', '', '', '', '', '', '', '', ''],
                ReturnSumColumn: ['', '', '', '', '', '', '', '', '', '', '', ''],
                ColumnLookup: [],
                ListLookup: []
              }}
              ArrayStyleRow={{
                Column: ['Open', 'Open'],
                Logic: ['=', '='],
                ValueLogic: [1, 104],
                Style: ['trDeleted', 'trDeleted']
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
                params={{
                  bgstyle1: "",
                  bgstyle2: "",
                  bgstyle3: "",
                  bgstyle4: "",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default NoSeriesLine;
