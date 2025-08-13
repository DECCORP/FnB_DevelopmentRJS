import { useEffect, useState } from "react";
import { debounce } from "lodash";
import * as Icons from "react-icons/bs";
import {
  Body,
  Cell,
  CellCheckBox,
  CellText,
  CellDate,
  Header,
  HeaderCell,
  HeaderRow,
  Row,
  Table,
} from "../../Common/Table";
import AccessData from "../../../AccessData/AccessData";
import { Notic, Label} from "../../Common";
import * as IconsIO5 from "react-icons/io5";

import AddDMeetingLine, { DeleteDMeetingLine, ReadRowDMeetingLine, UpdateDMeetingLine } from "../../Features/DMeetingLine/CRUDDMeetingLine";
import ModalImage from "../../Common/ModalImage";
import Pagination from "../../Views/Pagination/Pagination";
import InputSearchList from "../../Views/RowInput/InputSearchList";


const URLImage = 'http://192.168.2.103:8011/Uploads/QRCode/'
function DMeetingLine({
  idsql,
  pwsql,
  PageRecord,
  MenuRoles,
  docNo,
  setLoading,
  itemSelectDMeeting,
  userID,
  QRTrigger,
  setList,
  ChangeDMeetingSelect
}) {
  // docNo is Purchase Order Header No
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
  const [openImage, setOpenImage] = useState(null);
  const [changeListUser, setChangeListUser] = useState();
  const columnNames = [
    'STT',
    //'Mã cuộc họp, hội nghị',
    'Người tham dự',
    'Email',
    'Số điện thoại',
    'Vai trò',
    'Chi, đảng bộ',
    'Cấp bậc, chức vụ',
    'Số ghế ngồi',
    'Đã điểm danh',
    'Ngày điểm danh',
    'Ngoại lệ',
    'QRCode',
    'Ngày cập nhật',
    'Người cập nhật',
    'Người tạo',
  ];
  const ClickRow = (item) => {
    if (itemSelect === item) {
      setItemSelect([]);
    } else {
      setItemSelect(item);
    }
  };

  const GetListItem = async (p, docNo) => {
    setLoading(true);
    setList({});
    setTextSearch("");
    let strSQL = `select * FROM [ViewDMeetingLine] Where [Code] = N'${docNo}' Order By RowID;`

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
      setList(list); //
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
  const HandlerPagination = (p, itemlist, type) => {
    if (type === 0) {
      NextPreviousList(p);
    }
  }
  const ResetValueColumn = () => {
    setItemSelect({});
  };

  useEffect(() => {
    GetListItem(1, docNo);
  }, [docNo, QRTrigger]);

  return (
    <>
      {/* Title */}
      {/* <div className="flex w-full h-4 items-center py-1 bg-[#b0dbff]">
        <Icons.BsFillPinAngleFill size={12} color="#0000db" />
        <Label
          className="font-semibold text-[#0202d1]"
          name="Danh sách tham dự"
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
        <div title="Thêm dữ liệu">
        {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1) && 
        ((parseInt(itemSelectDMeeting.Status) === 0) || (parseInt(itemSelectDMeeting.Status) === 1)) &&
        (parseInt(itemSelectDMeeting.Blocked) === 0)
        ? (
          <AddDMeetingLine
            idsql={idsql}
            pwsql={pwsql}
            ResetValueColumn={ResetValueColumn}
            GetListItem={() => GetListItem(1, docNo)}
            Page={Page}
            docNo={docNo}
            setNotic={setNotic}
            userID={userID}
            listDMeetingLine={listItem}
            changeListUser={changeListUser}
            setChangeListUser={setChangeListUser}
            ChangeDMeetingSelect={ChangeDMeetingSelect}
          />
        ) : null}
        </div>
        <div title="Chỉnh sửa dữ liệu">
        {(parseInt(itemSelect.RowID) > 0 && 
        ((parseInt(itemSelectDMeeting.Status) === 0) || (parseInt(itemSelectDMeeting.Status) === 1)) && 
        ((parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1)) &&
        (parseInt(itemSelectDMeeting.Blocked) === 0)
      ) ? (
          <UpdateDMeetingLine
            idsql={idsql}
            pwsql={pwsql}
            ResetValueColumn={ResetValueColumn}
            GetListItem={() => GetListItem(1, docNo)}
            Page={Page}
            docNo={docNo}
            setNotic={setNotic}
            itemSelect={itemSelect}
            userID={userID}
            listDMeetingLine={listItem}
            ChangeDMeetingSelect={ChangeDMeetingSelect}
          />
        ) : null}
        </div>
        <div title="Xóa dữ liệu">
        {parseInt(itemSelect.RowID) > 0 &&
        ((parseInt(itemSelectDMeeting.Status) === 0) || (parseInt(itemSelectDMeeting.Status) === 1)) &&
        (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1) &&
        (parseInt(itemSelectDMeeting.Blocked) === 0)
        ? (
          <DeleteDMeetingLine
            idsql={idsql}
            pwsql={pwsql}
            ResetValueColumn={ResetValueColumn}
            GetListItem={() => GetListItem(1, docNo)}
            Page={Page}
            mainNo={docNo}
            setNotic={setNotic}
            itemSelect={itemSelect}
            setChangeListUser={setChangeListUser}
            ChangeDMeetingSelect={ChangeDMeetingSelect}
          />
        ) : null}
        </div>
        <div title="Xem thông tin">
        {parseInt(itemSelect.RowID) > 0 &&
        (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
          <ReadRowDMeetingLine itemSelect={itemSelect}/>
        ) : null}
        </div>
        <div className="flex ml-auto">
                  <InputSearchList type={0} listDef={listItem} setListDefFilter={setListItemFilter} PageF={Page}
                                  setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
          {/* <TextSearch1 value={textSearch} onChange={searchList} /> */}
        </div>
      </div>
      <div className="h-[250px] w-screen overflow-auto pb-1">
        <Table>
          <Header>
            <HeaderRow>
            {columnNames.map((item, index) => {                                      
                                        return <HeaderCell key={index}>{item}</HeaderCell>;
                                    })}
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
                  cs = "bg-info text-blue-500";
                } 
                if (docType === 2) {
                  cs = "bg-[#FFE0C0] text-blue-900";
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
                    {/* <CellText>{item.Code}</CellText> */}
                    <CellText nowrap>{item.Name +" "+ item.UserID}</CellText>
                    <CellText nowrap>{item.Email}</CellText>
                    <CellText nowrap>{item.PhoneNumber}</CellText>
                    <CellText nowrap>{item.DescriptionP}</CellText>
                    {/* <CellText>{item.FileName}</CellText> */}
                    <CellText nowrap>{item.OrganizationName}</CellText>
                    <CellText nowrap>{item.DescriptionOL}</CellText>
                    <CellText nowrap>{item.Seat}</CellText>
                    <CellCheckBox value={item.CheckedIn}></CellCheckBox>
                    <CellDate className={`whitespace-nowrap`} fullDate>{item.CheckedInDate}</CellDate>
                    <CellCheckBox value={item.Type}></CellCheckBox>
                    <Cell >{item.FileName ? <IconsIO5.IoQrCodeSharp size={12} className='m-auto cursor-pointer' color='blue' onClick={() => {
                      setOpenImage(item.FileName);
                    }}/> : null}</Cell>
                    <CellDate  className={`whitespace-nowrap`} fullDate>{item.LastDateModified}</CellDate>
                    <CellText nowrap>{item.LastUserModified}</CellText>
                    <CellText nowrap>{item.LoginID}</CellText>              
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
      {openImage? 
      <ModalImage
      close={setOpenImage}
      title={"[#" + docNo +"] " + itemSelectDMeeting.Name}
      >
        <div
                className={`w-auto h-auto`}
              >
                    {openImage ? <img src={`${URLImage}${openImage}.png`} alt={"QRCode"} className='w-auto h-auto mx-auto' /> : null}
                <div className='mt-10'>                       
                  <div className="flex justify-between">
                  <Label name={"Người tham dự:"}></Label>
                  <Label className={'font-bold'} name={itemSelect.UserID +" - " + itemSelect.Name}></Label>
                  </div>   
                  <div className="flex justify-between">
                  <Label name={"Vai trò:"}></Label>
                  <Label className={'font-bold'} name={itemSelect.DescriptionP}></Label>
                  </div> 
                  <div className="flex justify-between">
                  <Label name={"Cấp bậc, chức vụ:"}></Label>
                  <Label className={'font-bold'} name={itemSelect.DescriptionOL}></Label>
                  </div>
                  <div className="flex justify-between">
                  <Label name={"Số ghế:"}></Label>
                  <Label className={'font-bold'} name={itemSelect.Seat}></Label>
                  </div>
                </div>  
              </div>  

      </ModalImage> : null}
      
      
    </>
  );
}

export default DMeetingLine;
