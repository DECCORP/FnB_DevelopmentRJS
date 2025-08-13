import { useEffect, useState } from 'react';
import { debounce } from 'lodash';
import * as Icons from 'react-icons/bs';
import { useLocation } from 'react-router-dom';
import { useAppContext } from '../../../../../Context/AppProvider';
// import { TextSearch } from '../../../../Common';
import {
  Body,
  Cell,
  CellDate,
  CellNumber,
  Header,
  HeaderCell,
  HeaderRow,
  Row,
  Table,
} from '../../../../Common/Table';
import Pagination from '../../../../Views/Pagination/Pagination';
import AccessData from '../../../../../AccessData/AccessData';
import InputSearchList from '../../../../Views/RowInput/InputSearchList';

function SalesOrderProductionLine001({ PageRecord, docNo }) {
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

  const ClickRow = (item) => {
    if (itemSelect === item) {
      setItemSelect({});
    } else {
      setItemSelect(item);
    }
  };

  const GetListItem = async (p, docNo) => {
    setLoading(true);
    setTextSearch('');
    let strSQL = `SELECT a.RowID, a.[No_] No, a.[Unit of Measure] UnitofMeasure, a.[Quantity] Quantity, a.[Item Name] ItemName, a.[Quantity (Base)] QuantityBase, a.[Unit Price] UnitPrice, a.[Lot No_] LotNo, a.[Expiration Date] ExpirationDate, a.[Purchasing Code] PurchasingCode, a.[Amount] Amount, a.[Line Discount %] LineDiscount, a.[Line Discount Amount] LineDiscountAmount, a.[VAT Bus_ Posting Group] VATBusPostingGroup, a.[VAT Prod_ Posting Group] VATProdPostingGroup, a.[VAT Base Amount] VATBaseAmount, a.[VAT Amount] VATAmount, a.[Document Type] DocumentType, d.Description DocumentTypeDesc, a.[Description 3] Description3, a.[Amount Including VAT] AmountIncludingVAT, a.[Quantity Shipped] QuantityShipped, a.[Qty_ to Invoice] QtytoInvoice, a.[Quantity Invoiced] QuantityInvoiced, a.[Service Order No_] ServiceOrderNo, a.[Status] Status, b.Description StatusDesc
        FROM [Sales Order Line] a 
        LEFT JOIN [DataIntLookup] b ON a.[Status] = b.Code AND b.Type = 0 AND b.YourReference = 'soleh' 
        LEFT JOIN [DataIntLookup] d ON a.[Document Type] = d.Code AND d.Type = 15 AND d.YourReference = 'soleh' 
        WHERE a.[Document No_] = N'${docNo}'  
        ORDER BY a.[Service Order No_], a.[Document Type], a.[No_];`;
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

        {/* {parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1 ? (
          <AddSalesOrderLine001
            GetListItem={GetListItem}
            Page={Page}
            parentRow={parentRow}
          />
        ) : null} */}

        {/* {parseInt(itemSelect.RowID) > 0 &&
        (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
          <UpdateSalesOrderLine001Shop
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
        ) : null} */}

        {/* {parseInt(itemSelect.RowID) > 0 &&
        (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1) ? (
          <DeleteSalesOrderLine001Shop
            idsql={idsql}
            pwsql={pwsql}
            ResetValueColumn={ResetValueColumn}
            GetListItem={GetListItem}
            Page={Page}
            mainNo={docNo}
            setNotic={setNotic}
            itemSelect={itemSelect}
          />
        ) : null} */}

        {/* {parseInt(itemSelect.RowID) > 0 &&
        (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
          <ReadSalesOrderLine001Shop item={itemSelect} mainNo={docNo} />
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
              <HeaderCell>Mã</HeaderCell>
              <HeaderCell>ĐVT</HeaderCell>
              <HeaderCell>Số Lượng</HeaderCell>
              <HeaderCell>Thông tin HH</HeaderCell>
              <HeaderCell>Số Lượng Tồn</HeaderCell>
              <HeaderCell>Giá Bán</HeaderCell>
              <HeaderCell>Số Lộ</HeaderCell>
              <HeaderCell>Hạn Dùng</HeaderCell>
              <HeaderCell>Tên NCC</HeaderCell>
              <HeaderCell>Số Tiền</HeaderCell>
              <HeaderCell>% Chiết Khấu</HeaderCell>
              <HeaderCell>Số Tiền Chiết Khấu</HeaderCell>
              <HeaderCell>Nhóm VAT</HeaderCell>
              <HeaderCell>Loại VAT</HeaderCell>
              <HeaderCell>Số Tiền Tính VAT</HeaderCell>
              <HeaderCell>Số Tiền VAT</HeaderCell>
              <HeaderCell>Loại Bán</HeaderCell>
              <HeaderCell>Ghi Chú</HeaderCell>
              <HeaderCell>Số Tiền Gồm VAT</HeaderCell>
              <HeaderCell>SLG Đã Xuất</HeaderCell>
              <HeaderCell>SLG Dự Chuyển</HeaderCell>
              <HeaderCell>SLG Đã Chuyển</HeaderCell>
              <HeaderCell>C.Trinh KM</HeaderCell>
              <HeaderCell>Trạng Thái</HeaderCell>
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
                    <Cell>{AccessData.IsDBNULL(item.UnitofMeasure, '')}</Cell>
                    <CellNumber>
                      {AccessData.IsDBNULL(item.Quantity, '')}
                    </CellNumber>
                    <Cell nowrap>{AccessData.IsDBNULL(item.ItemName, '')}</Cell>
                    <CellNumber>
                      {AccessData.IsDBNULL(item.QuantityBase, '')}
                    </CellNumber>
                    <CellNumber>
                      {AccessData.IsDBNULL(item.UnitPrice, '')}
                    </CellNumber>
                    <Cell>{AccessData.IsDBNULL(item.LotNo, '')}</Cell>
                    <CellDate>
                      {AccessData.IsDBNULL(item.ExpirationDate, '')}
                    </CellDate>
                    <Cell>{AccessData.IsDBNULL(item.PurchasingCode, '')}</Cell>
                    <CellNumber>
                      {AccessData.IsDBNULL(item.Amount, '')}
                    </CellNumber>
                    <CellNumber>
                      {AccessData.IsDBNULL(item.LineDiscount, '')}
                    </CellNumber>
                    <Cell>
                      {AccessData.IsDBNULL(item.LineDiscountAmount, '')}
                    </Cell>
                    <Cell>
                      {AccessData.IsDBNULL(item.VATBusPostingGroup, '')}
                    </Cell>
                    <Cell>
                      {AccessData.IsDBNULL(item.VATProdPostingGroup, '')}
                    </Cell>
                    <CellNumber>
                      {AccessData.IsDBNULL(item.VATBaseAmount, '')}
                    </CellNumber>
                    <CellNumber>
                      {AccessData.IsDBNULL(item.VATAmount, '')}
                    </CellNumber>
                    <Cell>
                      {AccessData.IsDBNULL(item.DocumentTypeDesc, '')}
                    </Cell>
                    <Cell>{AccessData.IsDBNULL(item.Description3, '')}</Cell>
                    <CellNumber>
                      {AccessData.IsDBNULL(item.AmountIncludingVAT, '')}
                    </CellNumber>
                    <CellNumber>
                      {AccessData.IsDBNULL(item.QuantityShipped, '')}
                    </CellNumber>
                    <CellNumber>
                      {AccessData.IsDBNULL(item.QtytoInvoice, '')}
                    </CellNumber>
                    <CellNumber>
                      {AccessData.IsDBNULL(item.QuantityInvoiced, '')}
                    </CellNumber>
                    <Cell>{AccessData.IsDBNULL(item.ServiceOrderNo, '')}</Cell>
                    <Cell>{AccessData.IsDBNULL(item.StatusDesc, '')}</Cell>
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

export default SalesOrderProductionLine001;
