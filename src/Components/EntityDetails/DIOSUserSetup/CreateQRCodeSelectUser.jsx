import { useEffect, useState } from "react";
import { debounce } from "lodash";
import * as Icons from "react-icons/bs";
import {
  Body,
  Cell,
  //CellDate,
  Header,
  HeaderCell,
  HeaderRow,
  Row,
  Table,
  CellCheckBox,
} from "../../Common/Table";
import { Label, Loading, Modal } from "../../Common";
//import moment from "moment";
import * as IconsIO5 from "react-icons/io5";
import AccessData from "../../../AccessData/AccessData";
//import TextSearch from "../../Common/TextSearch";
import InputSearchList from "../../Views/RowInput/InputSearchList";

function CreateQRCodeSelectUser({
  idsql,
  pwsql,
  PageRecord,
  GetListDef,
  itemSelect,
  userID,
  setNotic,
}) {
  const [textSearch, setTextSearch] = useState("");
  const [Page, setPage] = useState(1);
  const [listItem, setListItem] = useState([]);
  const [listItemFilter, setListItemFilter] = useState([]);
  const [frRecord, setFrRecord] = useState(0);
  const [toRecord, setToRecord] = useState(0);
  const [ListRecord, setListRecord] = useState(0);
  //const [item, setItem] = useState(itemSelect);
  const [itemSelectP, setItemSelectP] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  //const formatDate = "yyyy-MM-DD HH:mm:ss";
  const [listUserQRCode, setListUserQRCode] = useState([]);

  const handleCheckbox = (i ,name) => {
    setListUserQRCode((pre) =>{
      return pre.map((item, index) => {
        if(index === i) {
          return {
           ...item,
            [name]: item[name] ? 0 : 1
          }
        }
        else return item;
      })
    });
  };

  const handleClear = () => {
    setListUserQRCode([]);
  };
  const handleSubmit = async () => {
    setIsLoading(true);
    let listImageName = [""];
    let listContent = "";
    let strSql = "";
    for(let i = 0; i < listUserQRCode.length;i++){
      if(listUserQRCode[i].QRCode === 1){
        listImageName[i] = await AccessData.GetTextWithOutSpecialCharacter(listUserQRCode[i].UserID);
        listContent += listUserQRCode[i].Content + "|" + listImageName[i] +";";
        strSql += `UPDATE [User Setup] set [QRCodeFile] = '${listImageName[i]}' where [User ID] = '${listUserQRCode[i].UserID}';`;
      }      
    }    
    listContent = listContent.substring(0,listContent.length-1);
    if(listContent) {
      let pC = await AccessData.APICreateImageCodeToServer(idsql,pwsql,1,listContent,"",userID);
              if(pC.value[0].toString() === "success"){
                  let pD = await AccessData.SetDatabase(idsql,pwsql, strSql);
                  if (pD.value[0].toString() === "success") 
                      {
                        setNotic({
                          result: "success",
                          message: `Bạn đã tạo file QRCode thành công!!!`,
                        });
                        handleClear();
                        await GetListDef(PageRecord);
                        setIsLoading(false);
                        return { status: 'success'};                  
                      }
                  else{
                    console.log(pD.value[0].toString());
                    setNotic({
                      result: "error",
                      message: `Lỗi không thể tạo??? ${pD.value[0]}`,
                    });
                      }    
              }
    }
    else {
      setNotic({
        result: "error",
        message: `Vui lòng chọn user cần tạo mã QRCode!!!`,
      });
    }
        
    setIsLoading(false);
  };

  // const ClickRow = (item) => {
  //   if (itemSelectP === item) {
  //     setItemSelectP([]);
  //   } else {
  //     setItemSelectP(item);
  //   }
  // };

  const GetListSelectUser = async (p) => {
    setListUserQRCode([]);

    setIsLoading(true);
    setTextSearch("");
    let strSQL = `select U.[User ID] [UserID], U.[Name], U.[Employee No_] [EmployeeNo], U.[OrganizationCode], O.[OrganizationName] [DescriptionO],
                  U.[OrganizationLevel], DL.[Description] [DescriptionL], U.[MasterTable11], U.QRCodeFile, U.RowID from [User Setup] U 
                  LEFT JOIN [DataIntLookup] DL ON DL.[Code]= U.[OrganizationLevel] and DL.YourReference = 'OrganizationLevel'
                  LEFT JOIN [Organization] O ON O.[OrganizationCode]= U.[OrganizationCode]
                  where U.QRCodeFile IS NULL`;
    let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);

    if(listUserQRCode.length === 0) {
    for(let i=0;i<h.value[0].length;i++){      
      listUserQRCode.push({UserID: h.value[0][i].UserID, QRCode:1, Content: h.value[0][i].MasterTable11});
      }
    }
    setListUserQRCode(listUserQRCode);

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
    setIsLoading(false);
  };

  const NextPreviousList = (p) => {
    setIsLoading(true);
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
    setIsLoading(false);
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

  // useEffect(() => {
  //   GetListSelectUser(1);
  // }, []);

  return (
    <>      
      <Modal>
        <Modal.Open
          className="divbutonH bg-[#0F3ED5]"
          handleOpen={async () => {await GetListSelectUser(1)}}
          title={<IconsIO5.IoQrCodeSharp size={18} color="#fff" />}
          opens="create-qrcode"
        ></Modal.Open>
        <Modal.Body
          name="create-qrcode"
          title="Tạo QRCode"
          closeBtn
          titleBtn="Xác nhận"
          typeBtn="success"
          handleSubmit={handleSubmit}
          handleClear={handleClear}
          width={"100%"}
        >
          <div className="items-center justify-center flex-wrap pr-2 w-full">
           

            {/* Title */}
            <div className="flex w-full h-4 items-center py-1 bg-[#b0dbff]">
              <Icons.BsFillPinAngleFill size={12} color="#0000db" />
              <Label
                className="font-semibold text-[#0202d1]"
                name="Danh sách người dùng chưa có QRCode"
              />
            </div>
            {/* Features */}
            <div className="flex flex-wrap w-screen items-center cursor-pointer py-1">
              <div
                className="divbutonH bg-[#0F3ED5]"
                title="Reload dữ liệu"
                onClick={debounce(() => {
                  handleClear();
                  GetListSelectUser(1);
                }, 500)}
              >
                <Icons.BsArrowClockwise size={18} color="#fff" />
              </div>

              {/* {parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1 ? (
          <AddDMeetingDocumentEntry
            idsql={idsql}
            pwsql={pwsql}
            Page={Page}
            ResetValueColumn={ResetValueColumn}
            GetListDef={GetListDocumentEntry}
            userID={userID}
            docDMeeting={docDMeeting}
            statusDMeeting={statusDMeeting}
            setNotic={setNotic}
            listItem={listItem}
          />
        ) : null} */}

              <div className="flex ml-auto">
                        <InputSearchList type={0} listDef={listItem} setListDefFilter={setListItemFilter} PageF={Page}
                                                  setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setIsLoading}/>
                {/* <TextSearch1 value={textSearch} onChange={searchList} /> */}
              </div>
            </div>
            <div className="h-[450px] w-screen overflow-auto pb-1">
              <Table>
                <Header>
                  <HeaderRow>
                    <HeaderCell></HeaderCell>
                    <HeaderCell>
                      Mã người dùng
                    </HeaderCell>
                    <HeaderCell>Mã nhân viên</HeaderCell>
                    <HeaderCell> Họ tên</HeaderCell>
                    <HeaderCell>QRCode</HeaderCell>
                    <HeaderCell>Chức vụ</HeaderCell>
                    <HeaderCell>Mã chi đảng bộ</HeaderCell>                  
                  </HeaderRow>
                </Header>
                <Body>
                  {listItemFilter &&
                    listItemFilter.map((item, i) => {                                           
                      let cs = "";
                      if (item.RowID === itemSelectP.RowID) {
                        cs = "trSelect";                        
                      }
                      return (
                        <Row className={`${cs}`} key={i}>
                          <Cell>{i + 1}</Cell>
                          <Cell>{AccessData.IsDBNULL(item.UserID, "")}</Cell>
                          <Cell>{AccessData.IsDBNULL(item.EmployeeNo, "")}</Cell>
                          <Cell>{AccessData.IsDBNULL(item.Name, "")}</Cell>
                          <CellCheckBox
                            value={                              
                              AccessData.IsDBNULL(listUserQRCode[i]?.QRCode ? listUserQRCode[i].QRCode : 0, 1)
                              }
                            onClick={() => {
                              
                              handleCheckbox(i,"QRCode");
                            }}
                          ></CellCheckBox>  
                          <Cell>
                            {AccessData.IsDBNULL(item.DescriptionL, "")}
                          </Cell>
                          <Cell>
                            {AccessData.IsDBNULL(item.DescriptionO, "")}
                          </Cell>                                                                      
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
          </div>
        </Modal.Body>
      </Modal>
      {isLoading && <Loading />}
    </>
  );
}

export default CreateQRCodeSelectUser;
