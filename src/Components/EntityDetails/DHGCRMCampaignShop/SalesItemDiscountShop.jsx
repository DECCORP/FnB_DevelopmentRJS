import { useEffect, useState } from "react";
import { debounce } from "lodash";
import Label from "../../Common/Label";
import * as Icons from "react-icons/bs";
import {
  Body,
  Cell,
  Header,
  HeaderCell,
  HeaderRow,
  Row,
  Table,
} from "../../Common/Table";
import AccessData from "../../../AccessData/AccessData";
import ReadSalesItemDiscountShop from "../../Features/SalesItemDiscountShop/ReadSalesItemDiscountShop";

function SalesItemDiscountShop({
  idsql,
  pwsql,
  setLoading,
  PageRecord,
  MenuRoles,
  docNo,
  block,
}) {
  const [textSearch, setTextSearch] = useState("");
  const [listItem, setListItem] = useState([]);
  const [listItemFilter, setListItemFilter] = useState([]);
  const [Page, setPage] = useState(1);
  const [frRecord, setFrRecord] = useState(0);
  const [toRecord, setToRecord] = useState(0);
  const [ListRecord, setListRecord] = useState(0);
  const [itemSelect, setItemSelect] = useState({});

  const GetListSalesItemDiscountShop = async (p, docno) => {
    setLoading(true);
    setTextSearch("");
    let strSQL = `SELECT a.RowID, a.[Disc_ Item No_] [DiscItemNo], i.Name FItem, i.[Description 2] FDescription2, i.Durability FDurability, i.Description FDescription, i.[Item Group 1] FLocation, i.[Manufacturer Code] FManufacturer, a.[Disc_ Unit of Measure] [DiscUnitofMeasure], a.[Discount Quantity] [DiscountQuantity], a.[Document No_] [DocumentNo]
    FROM [Sales Item Discount] a
    LEFT JOIN [Item] i WITH(Nolock) ON a.[Disc_ Item No_] = i.[No_]
    WHERE a.[Document No_] = N'${docno}';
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

  const ClickRow = (item) => {
    if (itemSelect === item) {
      setItemSelect([]);
    } else {
      setItemSelect(item);
    }
  };

  const searchList = (e) => {
    const text = e.target.value;
    setTextSearch(text);
    let fp = Page - 1;
    if (text) {
      const newData = listItem.filter((item) => {
        let te = ";";
        Object.keys(item).forEach((x) => {
          te += item[x] + ";";
        });
        te = te.toString().toLowerCase();
        let textData = text.replaceAll("%", ".*").toLowerCase();

        let regex = new RegExp(textData);
        return regex.test(te) === true;
      });
      setListItemFilter(newData);
      setListRecord(newData.length);
      setFrRecord(parseInt(fp * PageRecord + 1));
      let tr = parseInt(PageRecord * Page);
      if (tr > newData.length) {
        tr = newData.length;
      }
      setToRecord(tr);
    } else {
      setListItemFilter(listItem);
      setListRecord(listItem.length);
      setFrRecord(parseInt(fp * PageRecord + 1));
      let tr = parseInt(PageRecord * Page);
      if (tr > listItem.length) {
        tr = listItem.length;
      }
      setToRecord(tr);
    }
  };

  useEffect(() => {
    GetListSalesItemDiscountShop(1, docNo);
  }, [docNo]);

  return (
    <>
      <div className="flex flex-wrap w-screen items-center cursor-pointer py-1">
        <div
          className="divbutonH bg-[#0F3ED5]"
          title="Reload dữ liệu"
          onClick={debounce(() => {
            GetListSalesItemDiscountShop(1, docNo);
          }, 500)}
        >
          <Icons.BsArrowClockwise size={18} color="#fff" />
        </div>

        {parseInt(itemSelect.RowID) > 0 &&
        docNo !== "" &&
        (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
          <ReadSalesItemDiscountShop
            itemSelect={itemSelect}
            docNo={itemSelect.DocumentNo}
          />
        ) : null}

        <div className="flex ml-auto">
          <div className="divSearchH2">
            <input
              type="text"
              id="txtsearch"
              value={textSearch}
              onChange={(e) => {
                searchList(e.target.value);
              }}
              className="h-7 text-[#000] block flex-1 min-w-0 w-full text-[13px] outline-0"
              placeholder="Search here..."
            />
          </div>
        </div>
      </div>
      <div className="h-[200px] w-screen overflow-auto my-1">
        <Table>
          <Header>
            <HeaderRow>
              <HeaderCell></HeaderCell>
              <HeaderCell>Mã Hàng CK</HeaderCell>
              <HeaderCell>Tên Hàng Hóa</HeaderCell>
              <HeaderCell>Hoạt Chất</HeaderCell>
              <HeaderCell>Hàm lượng/Nồng độ</HeaderCell>
              <HeaderCell>Quy Cách</HeaderCell>
              <HeaderCell>Nhóm Kho</HeaderCell>
              <HeaderCell>Nhà Sản Xuất</HeaderCell>
              <HeaderCell>ĐVT Hàng CK</HeaderCell>
              <HeaderCell>SLG Chiết Khấu</HeaderCell>
              <HeaderCell>Số Chứng Từ</HeaderCell>
            </HeaderRow>
          </Header>
          <Body>
            {listItemFilter &&
              listItemFilter.map((item, i) => {
                let cs = "";
                switch (block) {
                  case 3: cs = "trSt2"; break;
                  case 2: cs = "trSt100"; break;
                  case 404: cs = "trDeleted"; break;
                  default: cs = "";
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
                    <Cell>{AccessData.IsDBNULL(item.DiscItemNo, "")}</Cell>
                    <Cell>{AccessData.IsDBNULL(item.FItem, "")}</Cell>
                    <Cell>{AccessData.IsDBNULL(item.FDescription2, "")}</Cell>
                    <Cell>{AccessData.IsDBNULL(item.FDurability, "")}</Cell>
                    <Cell>{AccessData.IsDBNULL(item.FDesription, "")}</Cell>
                    <Cell>{AccessData.IsDBNULL(item.FLocation, "")}</Cell>
                    <Cell>{AccessData.IsDBNULL(item.FManufacturer, "")}</Cell>
                    <Cell>
                      {AccessData.IsDBNULL(item.DiscUnitofMeasure, "")}
                    </Cell>
                    <Cell>
                      {AccessData.IsDBNULL(item.DiscountQuantity, "")}
                    </Cell>
                    <Cell>{AccessData.IsDBNULL(item.DocumentNo, "")}</Cell>
                  </Row>
                );
              })}
          </Body>
        </Table>
      </div>
      <div className="flex flex-wrap w-screen items-center py-1">
        <div className="flex ml-auto">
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
        </div>
      </div>
    </>
  );
}

export default SalesItemDiscountShop;
