import { useState } from "react";
import moment from "moment";
import { FaPlus } from "react-icons/fa";
import AccessData from "../../../AccessData/AccessData";
import InputContainer from "../../Container/InputContainer";
import {
  Label,
  Loading,
  Modal,
  Input,
  Notic,
  SelectList,
  Checkbox,
} from "../../Common";
//import Checkbox from "../../Common";

// import {
//   strSQLBilltoCustomerNo,
//   strSQLCurrencyCode,
//   strSQLNo,
//   strSQLSelltoCustomerNo,
//   strSQLShiptoPostCode,
//   strSQLDocumentNo,
// } from "../../../SQLQueries/DMeetingVotingDetailQueries";

import {
  //strSQLDMeetingVotingDetail,
  strSQLDocumentNo,
  
} from "../../../SQLQueries/DMeetingVotingDetailQueries";

function AddDMeetingVote({
  idsql,
  pwsql,
  ResetValueColumn,
  GetListDef,
  //listDef,
  PageF,
  // ResponsibilityCenter,
  // EmployeeNo,
  userID,
  docNo,
}) {
  // const initState = {
  //   PostingDate: moment(new Date()).format("yyyy-MM-DD"),
  //   AmountTE: 0,
  //   QuantitySaleTolerantPercent: 0,
  //   AmountPointTE: 0,
  //   DocumentDate: moment(new Date()).format("yyyy-MM-DD"),
  //   CurrencyFactor: 0,
  //   InvoiceType: "1",
  //   SalespersonCode: EmployeeNo,
  //   Ship: 0,
  //   Invoice: 0,
  //   Status: "0",
  //   LoginID: userID,
  //   SystemDate: moment(new Date()).format("yyyy-MM-DD HH:mm:ss A"),
  //   SelltoCustomerNo: "",
  //   SelltoCustomerName: "",
  //   ShiptoAddress: "",
  //   PostingDescription: "",
  //   LocationCode: "",
  //   BilltoCustomerNo: "",
  //   CurrencyCode: "",
  //   SourceCode: "",
  //   ResponsibilityCenter: "",
  //   ShiptoPostCode: "",
  // };
  const initDMeetingVote = {
    DocumentNo: "",
    Code: "",
    Name: "",
    Multiple: 0,
    PostingDate: moment(new Date()).format("yyyy-MM-DD HH:mm"),
    FinishDate: moment(new Date()).format("yyyy-MM-DD HH:00"),
    LastDateModified: moment(new Date()).format("yyyy-MM-DD HH:mm"),
    LastUserModified: userID,
    LoginID: userID,
  };

  const [tbDMeetingVote, setTBDMeetingVote] = useState(initDMeetingVote);
  // const [itemNoSeries, setItemNoSeries] = useState();
  // const [NoSeries, setNoSeries] = useState([]);
  // const [itemCustomer, setItemCustomer] = useState();
  // const [listSelltoCustomer, setListSelltoCustomer] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [notic, setNotic] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTBDMeetingVote((pre) => ({
      ...pre,
      [name]: value,
    }));
  };
  const handleCheckbox = (name) => {
    setTBDMeetingVote((pre) => ({
      ...pre,
      [name]: pre[name] === 1 ? 0 : 1,
    }));
  };
  const handleSelect = (name, value) => {
    setTBDMeetingVote((pre) => ({
      ...pre,
      [name]: value,
    }));
  };

  // const handleSelectNo = (value) => {
  //   setItemNoSeries(value);
  //   setTBDMeetingVote((pre) => ({
  //     ...pre,
  //     No: NoSeries[value].Code,
  //     LocationCode: NoSeries[value].LocationCode,
  //     ResponsibilityCenter: NoSeries[value].ResponsibilityCenter,
  //     SourceCode: NoSeries[value].SourceCode,
  //   }));
  // };

  // const handleSelectSelltoCustomerNo = (value) => {
  //   // setItemNoSeries(value);
  //   const customer = listSelltoCustomer[value];
  //   setItemCustomer(value);
  //   setTBDMeetingVote((pre) => ({
  //     ...pre,
  //     SelltoCustomerNo: customer.Code,
  //     SelltoCustomerName: customer.Description,
  //     ShiptoAddress: customer.Address,
  //     BilltoCustomerNo: customer.Code,
  //     CurrencyCode: customer.CurrencyCode,
  //   }));
  // };

  const handleClear = () => {
    setTBDMeetingVote(initDMeetingVote);
    // setItemNoSeries();
    // setItemCustomer();
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    //validate
    let message = "";
    let result = "";
    
    if (!tbDMeetingVote.DocumentNo && !docNo) {
      result = "Error";
      message += "Bạn chưa chọn mã cuộc họp!!!.\r\n";
    }
    if (tbDMeetingVote.Name.trim().length<1) {
      result = "Error";
      message += "Tên, nội dung, tiêu đề biểu quyết chưa nhập!!!.\r\n";
    }
    if (!moment(tbDMeetingVote.FinishDate).isValid()) {
      result = "Error";
      message += "Lỗi định dạng thời gian biểu quyết!!!.\r\n";
    }
    if (
      moment(tbDMeetingVote.FinishDate).format("yyyy-MM-DD HH:mm") <= moment(new Date()).format("yyyy-MM-DD HH:mm")
    ) {
      result = "Error";
      message += "Thời gian biểu quyết không được nhỏ hơn hoặc bằng ngày hiện tại!!!.\r\n";
    }
    // if (
    //   moment(tbDMeetingVote.PostingDate) >= moment(tbDMeetingVote.FinishDate)
    // ) {
    //   result = "Error";
    //   message += "Thời gian biểu quyết không được nhỏ hơn hoặc bằng ngày tạo!!!.\r\n";
    // }
    // if(!tbDMeetingVote.Code){
    //   result = "Error";
    //   message += "Bạn chưa nhập mã biểu quyết!!!.\r\n";
    // }

    if (result) {
      setIsLoading(false);
      setNotic({
        result: result,
        message: message,
      });
      return;
    } else {
      // const no = await AccessData.GenerateOrderNo(
      //   idsql,
      //   pwsql,
      //   "SalesOrder",
      //   `AND [Code] = '${tbDMeetingVote.No}'`
      // );

      let strcolin =
        "[DocumentNo],[Code],[Name],[Multiple],[PostingDate],[FinishDate],[LastDateModified],[LastUserModified],[LoginID]";
      let H = await AccessData.GetListColumnTableDatabase(
        idsql,
        pwsql,
        "DMeetingVote",
        strcolin
      );

      if (H) {
        let so = await AccessData.GenerateOrderNo(
          idsql,
          pwsql,
          "DMeetingVote",
          ""
        );
        let strSql = H.value[0];
        strSql = strSql.replaceAll(
          "_0DocumentNo0_",
          AccessData.IsDBNULL(docNo ? docNo : tbDMeetingVote.DocumentNo, "")
        );
        strSql = strSql.replaceAll("_0Code0_", AccessData.IsDBNULL(so, ""));
        strSql = strSql.replaceAll(
          "_0Name0_",
          AccessData.IsDBNULL(tbDMeetingVote.Name, "")
        );
        strSql = strSql.replaceAll(
          "_0Multiple0_",
          AccessData.IsDBNULL(tbDMeetingVote.Multiple, "")
        );
        strSql = strSql.replaceAll(
          "_0PostingDate0_",
          moment(tbDMeetingVote.PostingDate).format("yyyy-MM-DD HH:mm")
        );
        strSql = strSql.replaceAll(
          "_0FinishDate0_",
          moment(tbDMeetingVote.FinishDate).format("yyyy-MM-DD HH:mm")
        );
        strSql = strSql.replaceAll(
          "_0LastDateModified0_",
          moment(tbDMeetingVote.LastDateModified).format("yyyy-MM-DD HH:mm")
        );
        strSql = strSql.replaceAll(
          "_0LastUserModified0_",
          AccessData.IsDBNULL(tbDMeetingVote.LastUserModified, "")
        );
        strSql = strSql.replaceAll(
          "_0LoginID0_",
          AccessData.IsDBNULL(tbDMeetingVote.LoginID, "")
        );

        let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);

        if (pC.value[0].toString() === "success") {
          ResetValueColumn();
          await GetListDef(PageF);
          setNotic({
            result: "success",
            message: `Bạn đã thêm mới thành công!!!`,
          });
          handleClear();
          setIsLoading(false);
          return { status: "success" };
        } else {
          setNotic({
            result: "success",
            message: `Lỗi không thể thêm mới??? ${pC.value[0].toString()}`,
          });
          setIsLoading(false);
        }
      }
    }
  };

  // useEffect(() => {
  //   setIsLoading(true);
  //   AccessData.GetDataTable(idsql, pwsql, strSQLNo(ResponsibilityCenter))
  //     .then((h) => {
  //       let p = h.value[0];
  //       if (p) {
  //         const ListData = p.map((item) => ({
  //           label: item.Code + " " + item.Description,
  //           value: item.Code,
  //           ...item,
  //         }));
  //         setNoSeries(ListData);
  //       }
  //     })
  //     .catch((err) => console.error(err))
  //     .finally(() => {
  //       setIsLoading(false);
  //     });
  // }, [idsql, pwsql, ResponsibilityCenter]);

  // useEffect(() => {
  //   setIsLoading(true);
  //   AccessData.GetDataTable(idsql, pwsql, strSQLSelltoCustomerNo)
  //     .then((h) => {
  //       let p = h.value[0];
  //       if (p) {
  //         const ListData = p.map((item) => ({
  //           label: item.Code + " " + item.Description,
  //           value: item.Code,
  //           ...item,
  //         }));
  //         setListSelltoCustomer(ListData);
  //       }
  //     })
  //     .catch((err) => console.error(err))
  //     .finally(() => {
  //       setIsLoading(false);
  //     });
  // }, [idsql, pwsql]);

  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-[#02c41c] hover:bg-green-600"
          title={<FaPlus size={18} color="#fff" title="Thêm mới cuộc biểu quyết"/>}
          opens="add-sales-order-header-001-shop"
        ></Modal.Open>
        <Modal.Body
          name="add-sales-order-header-001-shop"
          title="Thêm mới cuộc biểu quyết"
          closeBtn
          titleBtn="Thêm mới"
          typeBtn="success"
          handleSubmit={handleSubmit}
          handleClear={handleClear}
        >
          <div className="items-center justify-center w-[700px] max-[500px]:w-full flex flex-wrap px-1">
            {/* {!docNo && (
              <InputContainer>
                <div className="w-2/6 max-[500px]:w-full pl-2">
                  <Label name="Mã cuộc họp/hội nghị:" required />
                </div>
                <div className="w-4/6 max-[500px]:w-full border-[#d6d6d6] border-b-[1px]">
                  <SelectList
                    name="DocumentNo"
                    onChange={handleSelect}
                    loading={setIsLoading}
                    idsql={idsql}
                    pwsql={pwsql}
                    strSQL={strSQLDocumentNo}
                    showSearch
                  />
                </div>
              </InputContainer>
            )} */}
            {/* <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã:" required />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Code"
                  name="Code"
                  value={tbDMeetingVote.Code}
                  onChange={handleChange}
                />
              </div>
            </InputContainer> */}
            <InputContainer type='detail3'>
              <div className="flex w-2/6 max-[500px]:w-full">
                <Label name="Tên, nội dung, tiêu đề:" required />
              </div>
              <div className="flex w-4/6 max-[500px]:w-full border-[#d6d6d6] border-b-[1px]">
                <Input
                  id="Name"
                  name="Name"
                  value={tbDMeetingVote.Name}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer type='detail3'>
              <div className="flex w-2/6 max-[500px]:w-full">
                <Label name="Cho chọn nhiều phương án ?:" />
              </div>
              <div className="flex w-4/6 max-[500px]:w-full border-[#d6d6d6] border-b-[1px]">
                <Checkbox
                  value={tbDMeetingVote.Multiple}
                  onChange={() => handleCheckbox("Multiple")}
                />
              </div>
            </InputContainer>
            {/* <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Ngày tạo:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="PostingDate"
                  name="PostingDate"
                  type="datetime-local"
                  value={tbDMeetingVote.PostingDate}
                  onChange={handleChange}
                />
              </div>
            </InputContainer> */}
            <InputContainer type='detail3'>
              <div className="flex w-2/6 max-[500px]:w-full">
                <Label name="Thời hạn biểu quyết:" />
              </div>
              <div className="flex w-4/6 max-[500px]:w-full border-[#d6d6d6] border-b-[1px]">
                <Input
                  id="FinishDate"
                  type="datetime-local"
                  name="FinishDate"
                  value={tbDMeetingVote.FinishDate}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>

            {/* <InputContainer> 
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Xuất Kho" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Ship"
                  name="Ship"
                  value={item.Ship}
                  onChange={handleChange}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Hóa Đơn" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Invoice"
                  name="Invoice"
                  value={item.Invoice}
                  onChange={handleChange}
                  readOnly={true}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Loại Hóa Đơn" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="InvoiceType"
                  name="InvoiceType"
                  value={item.InvoiceType}
                  onChange={handleChange}
                  readOnly={true}
                />
              </div>
            </InputContainer> */}
          </div>
        </Modal.Body>
      </Modal>
      {isLoading && <Loading />}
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

export default AddDMeetingVote;
