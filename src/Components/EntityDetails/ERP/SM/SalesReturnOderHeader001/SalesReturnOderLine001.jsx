import { useEffect, useState } from "react";
import moment from "moment";
import { debounce } from "lodash";
import * as Icons from "react-icons/bs";
import {
  Body,
  Cell,
  CellCheckBox,
  Header,
  HeaderCell,
  HeaderRow,
  Row,
  Table,
} from "../../../../Common/Table";
import AccessData from "../../../../../AccessData/AccessData";
import { Notic } from "../../../../Common";
import {
  AddSalesReturnOrderLine001,
  UpdateSalesReturnOrderLine001,
  DeleteSalesReturnOrderLine001,
  ReadSalesReturnOrderLine001,
} from "../../../../Features/SalesReturnOrderLine001";
import Pagination from "../../../../Views/Pagination/Pagination";
import InputSearchList from "../../../../Views/RowInput/InputSearchList";

function SalesReturnOrderLine001({
  idsql,
  pwsql,
  PageRecord,
  MenuRoles,
  setLoading,
  docNo,
  mainResponsibilityCenter,
}) {
  // docNo is Sales Order Header No
  // mainResponsibilityCenter is Sales Order Header Responsibility Center
  const [textSearch, setTextSearch] = useState("");
  const [Page, setPage] = useState(1);
  const [listItem, setListItem] = useState([]);
  const [listItemFilter, setListItemFilter] = useState([]);
  const [frRecord, setFrRecord] = useState(0);
  const [toRecord, setToRecord] = useState(0);
  const [ListRecord, setListRecord] = useState(0);
  const [itemSelect, setItemSelect] = useState({});
  const [notic, setNotic] = useState(null);

  const ClickRow = (item) => {
    if (itemSelect === item) {
      setItemSelect([]);
    } else {
      setItemSelect(item);
    }
  };

  const GetListItem = async (p, docno) => {
    setLoading(true);
    setTextSearch("");
    let strSQL = `SELECT a.RowID, a.[No_] [No], a.[Unit of Measure] [UnitofMeasure], a.Quantity, a.[Amount Including VAT] [AmountIncludingVAT], a.[Item Name] [ItemName], a.[Quantity (Base)] [QuantityBase], a.[Unit Price] [UnitPrice], a.[Lot No_] [LotNo], a.[Expiration Date] [ExpirationDate], a.[Variant Code] [VariantCode], a.[Transaction Type] [TransactionType], a.Amount, a.[Line Discount %] [LineDiscount], a.[Line Discount Amount] [LineDiscountAmount], a.[VAT Bus_ Posting Group] [VATBusPostingGroup], a.[VAT Prod_ Posting Group] [VATProdPostingGroup], a.[VAT Base Amount] [VATBaseAmount], a.[VAT Amount] [VATAmount], a.[Work Type Code] [WorkTypeCode], a.[Document Type] [DocumentType], b.Description DocumentTypeDesc, a.[Description 3] [Description3], a.[Quantity Shipped] [QuantityShipped], a.[Qty_ to Invoice] [QtytoInvoice], a.[Quantity Invoiced] [QuantityInvoiced], a.[Service Order No_] [ServiceOrderNo], a.[Description 2] [Description2], a.[Shipment Date] [ShipmentDate], a.[Location Code] [LocationCode], a.Status, c.Description StatusDesc
        FROM [Sales Return Order Line] a
        LEFT JOIN [DataIntLookup] b ON a.[Document Type] = b.Code AND b.Type = 15 AND b.YourReference = 'soleh' 
        LEFT JOIN [DataIntLookup] c ON a.Status = c.Code AND c.Type =0 AND c.YourReference = 'soleh' 
        WHERE a.[Document No_] = N'${docno}';`;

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
  const HandlerPagination = (p,itemlist,type) => {
    if(type===0){
        NextPreviousList(p);
    } 
}
  const ResetValueColumn = () => {
    setItemSelect({});
  };

  useEffect(() => {
    GetListItem(1, docNo);
  }, [docNo]);

  return (
    <>
      {/* Title */}
      {/* <div className="flex w-full h-4 items-center py-1 bg-[#b0dbff]">
        <Icons.BsFillPinAngleFill size={12} color="#0000db" />
        <Label
          className="font-semibold text-[#0202d1]"
          name="Chi tiết đơn hàng bán"
        />
      </div> */}
      {/* Features */}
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

        {parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1 ? (
          <AddSalesReturnOrderLine001
            idsql={idsql}
            pwsql={pwsql}
            ResetValueColumn={ResetValueColumn}
            GetListItem={GetListItem}
            Page={Page}
            mainResponsibilityCenter={mainResponsibilityCenter}
            mainNo={docNo}
            setNotic={setNotic}
          />
        ) : null}

        {parseInt(itemSelect.RowID) > 0 &&
        (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
          <UpdateSalesReturnOrderLine001
            idsql={idsql}
            pwsql={pwsql}
            ResetValueColumn={ResetValueColumn}
            GetListItem={GetListItem}
            Page={Page}
            mainResponsibilityCenter={mainResponsibilityCenter}
            mainNo={docNo}
            setNotic={setNotic}
            itemSelect={itemSelect}
          />
        ) : null}

        {parseInt(itemSelect.RowID) > 0 &&
        (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1) ? (
          <DeleteSalesReturnOrderLine001
            idsql={idsql}
            pwsql={pwsql}
            ResetValueColumn={ResetValueColumn}
            GetListItem={GetListItem}
            Page={Page}
            mainNo={docNo}
            setNotic={setNotic}
            itemSelect={itemSelect}
          />
        ) : null}

        {parseInt(itemSelect.RowID) > 0 &&
        (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
          <ReadSalesReturnOrderLine001 item={itemSelect} mainNo={docNo} />
        ) : null}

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
              <HeaderCell></HeaderCell>
              <HeaderCell>Mã</HeaderCell>
              <HeaderCell>ĐVT</HeaderCell>
              <HeaderCell>Số Lượng</HeaderCell>
              <HeaderCell>Tổng Thanh Toán</HeaderCell>
              <HeaderCell>Thông tin HH</HeaderCell>
              <HeaderCell>Số Lượng Tồn</HeaderCell>
              <HeaderCell>Giá Bán</HeaderCell>
              <HeaderCell>Loại Bán</HeaderCell>
              <HeaderCell>C.Trình KM</HeaderCell>
              <HeaderCell>Tên CTKM</HeaderCell>
              <HeaderCell>Số Lô</HeaderCell>
              <HeaderCell>Hạn Dùng</HeaderCell>
              <HeaderCell>Tên NCC</HeaderCell>
              <HeaderCell>Hóa đơn VAT</HeaderCell>
              <HeaderCell>Số Tiền</HeaderCell>
              <HeaderCell>% Chiết Khấu</HeaderCell>
              <HeaderCell>Số Tiền Chiết Khấu</HeaderCell>
              <HeaderCell>Nhóm VAT</HeaderCell>
              <HeaderCell>Loại VAT</HeaderCell>
              <HeaderCell>Số Tiền Tính VAT</HeaderCell>
              <HeaderCell>Số Tiền VAT</HeaderCell>
              <HeaderCell>Mã Kênh Bán</HeaderCell>
              <HeaderCell>Ghi Chú</HeaderCell>
              <HeaderCell>SLG Đã Xuất</HeaderCell>
              <HeaderCell>SLG Dự chuyển</HeaderCell>
              <HeaderCell>SLG Đã Chuyển</HeaderCell>
              <HeaderCell>Ngày Xuất</HeaderCell>
              <HeaderCell>Mã Kho</HeaderCell>
              <HeaderCell>Trạng Thái</HeaderCell>
            </HeaderRow>
          </Header>
          <Body>
            {listItemFilter &&
              listItemFilter.map((item, i) => {
                let cs = "";
                // bg row
                const docType = parseInt(item.DocumentType);
                const status = parseInt(item.Status);
                if (status === 2) {
                  cs = "text-blue-500";
                } else if (status === 3) {
                  cs = "bg-[#c0ffc0]";
                } else if (status === 4) {
                  cs = "bg-[#ffe0c0]";
                } else if (status === 5) {
                  cs = "bg-[#c0ffff]";
                } else if (status === 6) {
                  cs = "bg-[#c0c0ff]";
                } else if (status === 7) {
                  cs = "bg-[#ffc0ff]";
                } else if (status === 8) {
                  cs = "bg-[#ff6347]";
                }
                if (docType === 1) {
                  cs = "bg-yellow-400";
                } else if (docType === 2) {
                  cs = "trSt6";
                }
                if (item.RowID === itemSelect.RowID) {
                  cs = "trSelect";
                }
                return (
                  <Row
                    className={`${cs}`}
                    key={i}
                    onClick={() => {
                      ClickRow(item);
                    }}
                  >
                    <Cell>{i + 1}</Cell>
                    <Cell>{AccessData.IsDBNULL(item.No, "")}</Cell>
                    <Cell>{AccessData.IsDBNULL(item.UnitofMeasure, "")}</Cell>
                    <Cell className="text-right">
                      {AccessData.IsDBNULL(item.Quantity, "")}
                    </Cell>
                    <Cell className="text-right bg-yellow-400">
                      {AccessData.FormatCurrency(
                        item.AmountIncludingVAT,
                        2,
                        ","
                      )}
                    </Cell>
                    <Cell nowrap>{AccessData.IsDBNULL(item.ItemName, "")}</Cell>
                    <Cell className="text-right">
                      {AccessData.FormatCurrency(item.QuantityBase, 2, ",")}
                    </Cell>
                    <Cell className="text-right">
                      {AccessData.FormatCurrency(item.UnitPrice, 2, ",")}
                    </Cell>
                    <Cell nowrap>
                      {AccessData.IsDBNULL(item.DocumentTypeDesc, "")}
                    </Cell>
                    <Cell>{AccessData.IsDBNULL(item.ServiceOrderNo, "")}</Cell>
                    <Cell>{AccessData.IsDBNULL(item.Description2, "")}</Cell>

                    <Cell>{AccessData.IsDBNULL(item.LotNo, "")}</Cell>
                    <Cell>
                      {AccessData.IsDBNULL(
                        moment(item.ExpirationDate).format("DD/MM/yyyy"),
                        ""
                      )}
                    </Cell>
                    <Cell>{AccessData.IsDBNULL(item.VariantCode, "")}</Cell>
                    <CellCheckBox value={item.TransactionType}></CellCheckBox>
                    <Cell className="text-right">
                      {AccessData.FormatCurrency(item.Amount, 2, ",")}
                    </Cell>
                    <Cell className="text-right">
                      {AccessData.FormatCurrency(item.LineDiscount, 2, ",")}
                    </Cell>
                    <Cell className="text-right">
                      {AccessData.IsDBNULL(item.LineDiscountAmount, "")}
                    </Cell>
                    <Cell>
                      {AccessData.IsDBNULL(item.VATBusPostingGroup, "")}
                    </Cell>
                    <Cell>
                      {AccessData.IsDBNULL(item.VATProdPostingGroup, "")}
                    </Cell>
                    <Cell className="text-right">
                      {AccessData.FormatCurrency(item.VATBaseAmount, 2, ",")}
                    </Cell>
                    <Cell className="text-right">
                      {AccessData.FormatCurrency(item.VATAmount, 2, ",")}
                    </Cell>
                    <Cell>{AccessData.IsDBNULL(item.WorkTypeCode, "")}</Cell>
                   
                    <Cell>{AccessData.IsDBNULL(item.Description3, "")}</Cell>
                    <Cell className="text-right">
                      {AccessData.FormatCurrency(item.QuantityShipped, 2, ",")}
                    </Cell>
                    <Cell className="text-right">
                      {AccessData.FormatCurrency(item.QtytoInvoice, 2, ",")}
                    </Cell>
                    <Cell className="text-right">
                      {AccessData.FormatCurrency(item.QuantityInvoiced, 2, ",")}
                    </Cell>
                    
                    <Cell>
                      {AccessData.IsDBNULL(
                        moment(item.ShipmentDate).format("DD/MM/yyyy"),
                        ""
                      )}
                    </Cell>
                    <Cell>{AccessData.IsDBNULL(item.LocationCode, "")}</Cell>
                    <Cell>{AccessData.IsDBNULL(item.StatusDesc, "")}</Cell>
                  </Row>
                );
              })}
          </Body>
        </Table>
      </div>
      <div className="flex flex-wrap w-screen items-center py-1">
        <div className='flex ml-auto'>
          <Pagination type={0} HandlerPagination={HandlerPagination} listpage={{ Listtype: 0, List: listItem, ListRecord: ListRecord, frRecord: frRecord, toRecord: toRecord, PageF: Page }} params={{ bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "" }} />
        </div>
        {/* <div className="flex ml-auto">
          <div className="divPagination">
            <div
              className="divbutonPag bg-[#3590d2] cursor-pointer"
              title="Xem thông tin"
              onClick={() => {
                NextPreviousList(parseInt(Page - 1));
              }}
            >
              <Icons.BsFillSkipBackwardFill size={14} color="#fff" />
            </div>
            <p className="pPagination">
              {"Show record " +
                AccessData.FormatCurrency(frRecord, 0, ",") +
                "-" +
                AccessData.FormatCurrency(toRecord, 0, ",") +
                "/" +
                AccessData.FormatCurrency(ListRecord, 0, ",")}
            </p>
            <div
              className="divbutonPag bg-[#3590d2] cursor-pointer"
              title="Xem thông tin"
              onClick={() => {
                NextPreviousList(parseInt(Page + 1));
              }}
            >
              <Icons.BsFillSkipForwardFill size={14} color="#fff" />
            </div>
          </div>
        </div> */}
      </div>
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
          <div className="opacity-30 fixed inset-0 z-40 bg-black"></div>
        </>
      ) : null}
    </>
  );
}

export default SalesReturnOrderLine001;
