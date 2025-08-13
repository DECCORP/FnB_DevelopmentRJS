import { useEffect, useState } from "react";
import { debounce } from "lodash";
import { useLocation } from "react-router-dom";
import { useAppContext } from "../../../../../Context/AppProvider";
import Pagination from "../../../../Views/Pagination/Pagination";
import AccessData from "../../../../../AccessData/AccessData";

// import LineAddNewRow from "../../../../Features/ERP/IV/TransferOrderLine/LineAddNewRow";
// import LineUpdateRow from "../../../../Features/ERP/IV/TransferOrderLine/LineUpdateRow";
// import LineDeleteRow from "../../../../Features/ERP/IV/TransferOrderLine/LineDeleteRow";
import InputSearchList from "../../../../Views/RowInput/InputSearchList";
import { TableAutomatic } from "../../../../Common/TableAutomatic";

function TransferOrderLine({ PageRecord, docNo, MenuRoles, parentRow }) {
    const { id, pw } = useLocation().state.params.tb[0];
    const { setLoading } = useAppContext();
    const [Page, setPage] = useState(1);
    const [listItem, setListItem] = useState([]);
    const [listItemFilter, setListItemFilter] = useState([]);
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);
    const [itemSelect, setItemSelect] = useState({});

    const ClickRow = (item) => {
        if (itemSelect === item) {
            setItemSelect([]);
        } else {
            setItemSelect(item);
        }
    };

    const GetListItem = async (p, docNo) => {
        setLoading(true);
        let strSQL = `SELECT a.[Document No_] DocumentNo,a.[Line No_] [LineNo],a.[Item No_] ItemNo,a.[Description] [Description],a.[Quantity] Quantity,a.[Qty_ to Ship] QtytoShip,a.[Qty_ to Receive] QtytoReceive,a.[Quantity Shipped] QuantityShipped
            ,a.[Quantity Received] QuantityReceived,a.[Unit of Measure Code] UnitofMeasureCode,a.[Qty_ per Unit of Measure] QtyperUnitofMeasure,a.[Outstanding Quantity] OutstandingQuantity,a.[Gross Weight] GrossWeight,a.[Net Weight] NetWeight
            ,a.[Unit Volume] UnitVolume,a.[Units per Parcel] UnitsperParcel,a.[Shipment Date] ShipmentDate,a.[Receipt Date] ReceiptDate,a.[Status] Status,a.[Unit Cost] UnitCost,a.[Unit Cost (LCY)] UnitCostLCY,a.[Amount] Amount
            ,a.[Amount (LCY)] AmountLCY,a.[Variant Code] VariantCode,a.[Lot No_] LotNo,a.[Applies-to Entry] AppliestoEntry,a.[Unit Price (LCY)] UnitPriceLCY,a.[Reason Code] ReasonCode,a.[Project Code] ProjectCode,a.[Unit Price] [UnitPrice]
            ,a.[Job Code] JobCode,a.[From Bin Code] FromBinCode,a.[To Bin Code] ToBinCode,a.[VAT Base Amount] VATBaseAmount,a.[VAT Amount] VATAmount,a.[Amount Including VAT] AmountIncludingVAT,a.[From Location Code] FromLocationCode
            ,a.[To Location Code] ToLocationCode,a.[Expiration Date] ExpirationDate,a.[VAT %] VATPer,a.[VAT Bus_ Posting Group] VATBusPostingGroup,a.[VAT Prod_ Posting Group] VATProdPostingGroup,a.[Experiment No_] ExperimentNo
            ,a.[In Transit Location Code] [InTransitLocationCode],i.[Name] [ItemName],a.[RowID] ,a.[Document Type] [DocumentType],a.[Service Order No_] [ServiceOrderNo],a.[Qty_ KhaDung] [QtyKhaDung],a.[Outstanding Qty_KhaDung] [OutstandingQtyKhaDung] 
            ,d.[Description] AS [dStatus],u.[Description] [UnitName]--,c.[Description] AS [cDocumentType]
            FROM [Transfer Delete Line] a 
            LEFT JOIN [DataIntLookup] d ON a.[Status] = d.[Code] and d.[Type] = 0 AND d.[YourReference] = 'TransferOrder' 
            --LEFT JOIN [DataIntLookup] c ON a.[Document Type] = c.[Code] and c.[Type] = 88 AND c.[YourReference] = 'SOPHDocumentType' 
            LEFT JOIN [Item] i ON a.[Item No_]=i.[No_]
            LEFT JOIN [Unit of Measure] u ON a.[Unit of Measure Code]=u.[Code]
            WHERE a.[Document No_] = N'${docNo}';
        `;
        let h = await AccessData.GetDataTable(id, pw, strSQL);
        if (!h || !h.value || !Array.isArray(h.value) || h.value.length === 0) {
            console.error("Invalid data structure returned:", h);
            return; 
        }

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

    
    const HandlerPagination = (p, itemlist, type) => {
        if (type === 0) {
            NextPreviousList(p);
        }
    };
    // const ResetValueColumn = () => {
    //     setItemSelect([]);
    // }
    useEffect(() => {
        (async () => {
           await GetListItem(1, docNo);
        })();
    }, [docNo]);
    return (
        <>
            <div className="flex flex-wrap items-center w-screen py-1 cursor-pointer">
                {/* {parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1 ? (
                    <LineAddNewRow
                        ResetValueColumn={ResetValueColumn}
                        GetListItem={GetListItem}
                        Page={Page}
                        parentRow={parentRow}
                        docNo={docNo}
                        listDef={listItem}
                    />
                ) : null}
                {parseInt(itemSelect.RowID) > 0 &&
                    (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                    <LineUpdateRow
                        ResetValueColumn={ResetValueColumn}
                        GetListItem={GetListItem}
                        PageF={Page}
                        parentRow={parentRow}
                        itemSelect={itemSelect}
                        listDef={listItem}
                    />
                ) : null}   
                {parseInt(itemSelect.RowID) > 0 &&
                    (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1) ? (
                    <LineDeleteRow
                        ResetValueColumn={ResetValueColumn}
                        GetListItem={GetListItem}
                        PageF={Page}
                        itemSelect={itemSelect}
                        docNo={docNo}
                    />
                ) : null} */}
                <div className="flex ml-auto">
                    <InputSearchList type={0} listDef={listItem} setListDefFilter={setListItemFilter} PageF={Page}
                        setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
                </div>
            </div>
            <div className="h-[300px] w-screen overflow-auto pb-1">
                <TableAutomatic
                    List={listItem}
                    ListFilter={listItemFilter}
                    ClickRow={ClickRow}
                    RowSelect={itemSelect}
                    ColumnKey={"RowID"}
                    SumColumn={true}
                    indexCol={false}
                    FixColumn={0}
                    ArrayColumn={{
                        Title: ['Mã','Tên, quy cách','ĐVT','Số lượng','Số lô','Hạn sử dụng','Nhà cung cấp','Slg xuất kho','Slg đã xuất kho','Slg nhập kho','Slg đã nhập kho'],
                        Column: ['ItemNo','ItemName','UnitName','Quantity','LotNo','ExpirationDate','VariantCode','QtytoShip','QuantityShipped','QtytoReceive','QuantityReceived'],
                        ColumnType: ['','','','n|2','','d','','n|2','n|2','n|2','n|2'],
                        ColumnClass: ['','','','bg2Light2 font-bold','','','','','','',''],
                        ColumnFormat: ['','','','','','','','','','',''],
                        ReturnSumColumn: ['','','','Quantity','','','','QtytoShip','QuantityShipped','QtytoReceive','QuantityReceived'],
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
            <div className="flex flex-wrap items-center w-screen py-1">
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
                        params={{ bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "" }}
                    />
                </div>
            </div>
        </>
    );
}

export default TransferOrderLine;
