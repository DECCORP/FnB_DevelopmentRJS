import { useEffect, useState } from 'react';
import { debounce } from 'lodash';
import * as Icons from 'react-icons/bs';
import { useLocation } from 'react-router-dom';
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
import moment from 'moment';
import InputSearchList from '../../../../Views/RowInput/InputSearchList';


function PurchaseReturnOrderPostedLine({ initItem, PageRecord, docNo, MenuRoles, parentRow }) {
    const { id, pw } = useLocation().state.params.tb[0];
    const { setLoading } = useAppContext();
    const [textSearch, setTextSearch] = useState('');
    const [Page, setPage] = useState(1);
    const [listItem, setListItem] = useState([]);
    const [listItemFilter, setListItemFilter] = useState([]);
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);
    const [itemSelect, setItemSelect] = useState({});
    // const [notic, setNotic] = useState(null);

    // const ResetValueColumn = () => {
    //     setItemSelect([]);
    // }
    const ClickRow = (item) => {
        if (itemSelect === item) {
            setItemSelect([]);
        } else {
            setItemSelect(item);
        }
    };

    // const initPurChaseReturn = {
    //     No_: '',
    //     Quantity: '',
    //     UnitofMeasure: '',
    //     LotNo_: '',
    //     LineDiscountAmount: '',
    //     VATBaseAmount: '',
    //     VAT: '',
    //     //moment thay đổi cấu trúc hiển thị của ngày tháng
    //     VATAmount: '',
    //     AmountIncludeVAT: '',
    //     DocumentType: '',
    //     VATProd_PostingGroup: '',
    //     VATBus_PostingGroup: '',
    //     Qty_toReceive: '',
    //     Qty_toInvoice: '',
    //     QuantityReceived: '',
    //     uantityInvoiced: '',
    //     Status: ''
    // }

    const GetListItem = async (p, docNo) => {
        setLoading(true);
        setTextSearch('');
        let strSQL = `SELECT c.[RowID], c.[No_] No, c.[Quantity], l.[Item Group 1] FKho, l.[Name] FFItemName, l.[Description 2] FDescription2, l.[Description] FDescription3, l.[Durability] FDurability, b.[Name] FFManufacturerName, 
                c.[Unit of Measure] [UnitofMeasure], c.[Lot No_] [LotNo_], c.[Expiration Date] [ExpirationDate], c.[Purchasing Code] [PurchasingCode], c.[Cross-Reference No_] [CrossReferenceNo_], c.[Unit Cost] [UnitCost], c.[Amount] [Amount], c.[Line Discount %] [LineDiscount], c.[Line Discount Amount] [LineDiscountAmount], c.[VAT Base Amount] [VATBaseAmount], c.[VAT %] [VAT], c.[VAT Amount] [VATAmount], c.[Amount Including VAT] [AmountIncludingVAT], n.[Description] [DocType] ,c.[Document Type] [DocumentType], c.[VAT Prod_ Posting Group] [VATProd_PostingGroup], c.[VAT Bus_ Posting Group] [VATBus_PostingGroup], c.[Qty_ to Receive] [Qty_toReceive], c.[Qty_ to Invoice] [Qty_toInvoice], c.[Quantity Received] [QuantityReceived], c.[Quantity Invoiced] [QuantityInvoiced], a.[Description][DesStatus], c.[Status] 
                FROM [Purchase Return Order Line] c 
                LEFT JOIN [Item] l ON c.[No_] = l.[No_]
                LEFT JOIN [Manufacturer] b ON l.[Manufacturer Code] = b.Code
                LEFT JOIN [DataIntLookup] a ON c.[Status] = a.[Code]
                LEFT JOIN [DataIntLookup] n ON c.[Document Type] = n.[Code]
                WHERE c.[Document No_] = '${docNo}'
                AND n.[YourReference] = 'LMH'
                AND a.[YourReference] = 'pr'
                ORDER BY c.[RowID];`;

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

    // const searchList = (e) => {
    //     const text = e.target.value;
    //     setTextSearch(text);
    //     let fp = Page - 1;
    //     if (text) {
    //         const newData = listItem.filter((item) => {
    //             let te = ';';
    //             Object.keys(item).forEach((x) => {
    //                 te += item[x] + ';';
    //             });
    //             te = te.toString().toLowerCase();
    //             let textData = text.replaceAll('%', '.*').toLowerCase();

    //             let regex = new RegExp(textData);
    //             return regex.test(te) === true;
    //         });
    //         setListItemFilter(newData);
    //         setListRecord(newData.length);
    //         setFrRecord(parseInt(fp * PageRecord + 1));
    //         let tr = parseInt(PageRecord * Page);
    //         if (tr > newData.length) {
    //             tr = newData.length;
    //         }
    //         setToRecord(tr);
    //     } else {
    //         setListItemFilter(listItem);
    //         setListRecord(listItem.length);
    //         setFrRecord(parseInt(fp * PageRecord + 1));
    //         let tr = parseInt(PageRecord * Page);
    //         if (tr > listItem.length) {
    //             tr = listItem.length;
    //         }
    //         setToRecord(tr);
    //     }
    // };
    const HandlerPagination = (p, itemlist, type) => {
        if (type === 0) {
            NextPreviousList(p);
        }
    };

    useEffect(() => {
        GetListItem(1, docNo);
    }, [docNo]);

    return (
        <>
            <div className="flex flex-wrap w-screen items-center cursor-pointer py-1">
                <div
                    className="divbutonH bg-[#0F3ED5]"
                    title="Reload dữ liệu"
                    onClick={debounce(() => {
                        GetListItem(1, docNo);
                    }, 500)}
                >
                    <Icons.BsArrowClockwise size={18} color="#fff" />
                </div>
                {/* {parseInt(itemSelect.RowID) > 0 &&
                    (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                    <ReturnDetailRead item={itemSelect} mainNo={docNo} />
                ) : null} */}

                <div className="flex ml-auto">
                          <InputSearchList type={0} listDef={listItem} setListDefFilter={setListItemFilter} PageF={Page}
                                          setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
                    {/* <TextSearch1 value={textSearch} onChange={searchList} /> */}
                </div>
            </div>
            <div className="h-[300px] w-screen overflow-auto pb-1">
                <Table>
                    <Header>
                        <HeaderRow>
                            <HeaderCell>Mã Hàng</HeaderCell>
                            <HeaderCell>Số Lượng</HeaderCell>
                            <HeaderCell>Tên Hàng Hóa</HeaderCell>
                            <HeaderCell>Hoạt Chất</HeaderCell>
                            <HeaderCell>Hàm Lượng/Nồng Độ</HeaderCell>
                            <HeaderCell>Quy Cách</HeaderCell>
                            <HeaderCell>Nhóm Kho</HeaderCell>
                            <HeaderCell>NSX</HeaderCell>
                            <HeaderCell>ĐVT</HeaderCell>
                            <HeaderCell>Số Lô</HeaderCell>
                            <HeaderCell>Hạn Dùng</HeaderCell>
                            <HeaderCell>Mã NCC</HeaderCell>
                            <HeaderCell>Áp Cho Mã</HeaderCell>
                            <HeaderCell>Giá Nhập</HeaderCell>
                            <HeaderCell>Thành Tiền</HeaderCell>
                            <HeaderCell>% Giảm giá</HeaderCell>
                            <HeaderCell>Số Tiền CK</HeaderCell>
                            <HeaderCell>Số Tiền Sau CK</HeaderCell>
                            <HeaderCell>VAT %</HeaderCell>
                            <HeaderCell>Số Tiền VAT</HeaderCell>
                            <HeaderCell>Số Tiền Gồm VAT</HeaderCell>
                            <HeaderCell>Loại SP</HeaderCell>
                            <HeaderCell>Nhóm SP ĐK VAT</HeaderCell>
                            <HeaderCell>Nhóm Định Khoản VAT</HeaderCell>
                            <HeaderCell>SLG Dự Xuất</HeaderCell>
                            <HeaderCell>SLG Dự chuyển</HeaderCell>
                            <HeaderCell>Số Lượng Đã Xuất</HeaderCell>
                            <HeaderCell>SLG Đã Chuyển Hóa Đơn</HeaderCell>
                            <HeaderCell>Trạng thái</HeaderCell>
                        </HeaderRow>
                    </Header>
                    <Body>
                        {listItemFilter &&
                            listItemFilter.map((item, i) => {
                                let cs = '';
                                if (item.RowID === itemSelect.RowID) {
                                    cs = 'trSelect';
                                }
                                return (
                                    <Row
                                        className={`${cs}`}
                                        key={i}
                                        onClick={() => {
                                            ClickRow(item);
                                        }}
                                    >
                                        <Cell>{AccessData.IsDBNULL(item.No, '')}</Cell>
                                        <Cell>{AccessData.IsDBNULL(item.Quantity, '')}</Cell>
                                        <Cell>{AccessData.IsDBNULL(item.FFItemName, '')}</Cell>
                                        <Cell>{AccessData.IsDBNULL(item.FDescription2, '')}</Cell>
                                        <Cell>{AccessData.IsDBNULL(item.FDurability, '')}</Cell>
                                        <Cell>{AccessData.IsDBNULL(item.FDescription3, '')}</Cell>
                                        <Cell>{AccessData.IsDBNULL(item.FKho, '')}</Cell>
                                        <Cell>{AccessData.IsDBNULL(item.FFManufacturerName, '')}</Cell>
                                        <Cell>{AccessData.IsDBNULL(item.UnitofMeasure, '')}</Cell>
                                        <Cell>{AccessData.IsDBNULL(item.LotNo_, '')}</Cell>
                                        <Cell>{moment(AccessData.IsDBNULL(item.ExpirationDate, '')).format('DD/MM/YYYY')}</Cell>
                                        <Cell>{AccessData.IsDBNULL(item.PurchasingCode, '')}</Cell>
                                        <Cell>{AccessData.IsDBNULL(item.CrossReferenceNo_, '')}</Cell>
                                        <Cell>{AccessData.IsDBNULL(item.UnitCost, '')}</Cell>
                                        <Cell>{AccessData.IsDBNULL(item.Amount, '')}</Cell>
                                        <Cell>{AccessData.IsDBNULL(item.LineDiscount, '')}</Cell>
                                        <Cell>{AccessData.IsDBNULL(item.LineDiscountAmount, '')}</Cell>
                                        <Cell>{AccessData.IsDBNULL(item.VATBaseAmount, '')}</Cell>
                                        <Cell>{AccessData.IsDBNULL(item.VAT, '')}</Cell>
                                        <Cell>{AccessData.IsDBNULL(item.VATAmount, '')}</Cell>
                                        <Cell>{AccessData.IsDBNULL(item.AmountIncludingVAT, '')}</Cell>
                                        <Cell>{AccessData.IsDBNULL(item.DocType, '')}</Cell>
                                        <Cell>{AccessData.IsDBNULL(item.VATProd_PostingGroup, '')}</Cell>
                                        <Cell>{AccessData.IsDBNULL(item.VATBus_PostingGroup, '')}</Cell>
                                        <Cell>{AccessData.IsDBNULL(item.Qty_toReceive, '')}</Cell>
                                        <Cell>{AccessData.IsDBNULL(item.Qty_toInvoice, '')}</Cell>
                                        <Cell>{AccessData.IsDBNULL(item.QuantityReceived, '')}</Cell>
                                        <Cell>{AccessData.IsDBNULL(item.QuantityInvoiced, '')}</Cell>
                                        <Cell>{AccessData.IsDBNULL(item.DesStatus, '')}</Cell>
                                    </Row>
                                );
                            })}
                    </Body>
                </Table>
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

export default PurchaseReturnOrderPostedLine;
