import InputContainer from "../../../../Container/InputContainer";
import { FaPlus } from "react-icons/fa";
import Label from "../../../../Common/Label";
import SelectList from "../../../../Common/SelectList";
//import AccessData from '../../AccessData/AccessData';
import moment from "moment";
import { useState } from "react";
import Modal from "../../../../Common/Modal";
import Input from "../../../../Common/Input";
// import { strSQLAccounttype,strSQLGLAccount,strSQLMark,strSQLOrd } from "../../../SQLQueries/FinancialBalanceSheet";
import {
  strDimensionCode,
  strDimensionValueCode,
} from "../../../../../SQLQueries/ERP/FA/DocumentDimensionSalesReceiptQueries";
import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";

function AddNewRow({
  ResetValueColumn,
  GetListItem,
  PageF,
  //listDef,
  docNo,
  parentRow,
  lineNo,
  amount
}) {
  //const [customer, setCustomer] = useState(initCustomer);
  // Sử dụng useAppContext để truyển state trực tiếp từ component cha đến component con bất kỳ
  // mà không cần treo theo thứ tự qua từng components
  // Trong useAppContext đã xây dựng sẵn Loading và Notic sử dụng chung trong các components,
  // nên khi truyền state setLoading, setNotic là để người dùng set lại state để thực hiện components
  const { setLoading, setNotic } = useAppContext();

  //Sử dụng useLocation là để lấy dữ liệu từ React Router context
  //Nó là một hook dùng để truy cập thông tin liên quan đến URL hiện tại từ React Router.
  const location = useLocation();
  const {
    id: idsql, //id là key ban đầu, idsql là key khi muốn đặt lại tên
    pw: pwsql,
    UserID: userID,
    ResponsibilityCenter: resOrder,
    SourceCode: srcOrder,
  } = location.state.params.tb[0];
  const initDocumentDimensionSalesReceipt = {
    TableID: 0,
    DocumentType: 0,
    DocumentNo: docNo,
    LineNo: 0,
    DimensionCode: "",
    DimensionValueCode: "",
    AccountNo: "",
    ValuePosting: 0,
    PostingSite: 0,
    Amount: 0,
    PlannningLoanDate: moment(new Date()).format("yyyy-MM-DD"),
    PlanningPaymentDate: moment(new Date()).format("yyyy-MM-DD"),
    PlanningPaymentAmount: 0,
    PlanningInterestDate: moment(new Date()).format("yyyy-MM-DD"),
    PlanningInterestAMount: 0,
    TestResult: 0,
    TestDescription: "",
    QAName: "",
    Quality: 0,
    Other: "",
    WeightNet: 0,
    GrossWeight: 0,
    Volumn: 0,
    Duration: 0,
    Status: 0,
    Description: "",
    RowID: 0,
  };

  const [tbDocumentDimensionSalesReceipt, setTBDocumentDimensionSalesReceipt] =
    useState(initDocumentDimensionSalesReceipt);
  //console.log(strAccountNo(resOrder, srcOrder));

  const trigger = async (name, value) => {
    // tạo nên 1 object trong đó có ...tbSalesReceiptHeader là để sao chép dữ liệu từ tbSalesReceiptHeader
    // và computed property  [name]: value --> trong đó key name sẽ nhận giá trị tên key là value
    let r = { ...tbDocumentDimensionSalesReceipt, [name]: value };
    if (parseInt(r.Amount) === 0) {
      r.Amount = amount;
    }
    let sql, data;
    switch (name) {
      case "DimensionCode":
        r.Description = "";
        r.DimensionValueCode = [];
        sql = `select [Table ID] [TableID]
          from [Dimension] where [Code] = '${r.DimensionCode}'`;
        // data = [];
        data = await AccessData.GetDataBySQL(idsql, pwsql, sql);
        if (data.length > 0) {
          r.TableID = AccessData.IsDBNULL(data[0].TableID, 0);
         // console.log('TableID',r.TableID)
        }
        break;
      case "DimensionValueCode":
        sql = `select a.[Name]
            from [Dimension Value] a  where a.[Code] = '${r.DimensionValueCode}'`;
        //data = [];
        data = await AccessData.GetDataBySQL(idsql, pwsql, sql);
        //console.log(data);
        if (data.length > 0) {
          //giá trị lấy trong bảng Customer
          r.Description = AccessData.IsDBNULL(data[0].Name, "");
         
        }

        break;
      default:
        //throw new Error("Invalid name: " + name);
        break;
    }
    return r;
  };

  const handleChange = async (e) => {
    const { name, value } = e.target;
    const dataTrigger = await trigger(name, value);
    setTBDocumentDimensionSalesReceipt(dataTrigger);
    // setTBSalesReceiptHeader((pre) => ({
    //   ...pre,
    //   [name]: value,
    // }));
  };
  const handleSelect = async (name, value) => {
    const dataTrigger = await trigger(name, value);
    setTBDocumentDimensionSalesReceipt(dataTrigger);

    // setTBSalesReceiptHeader((pre) => ({
    //   ...pre,
    //   [name]: value,
    // }));
  };
  // const handleCheckbox = (name) => {
  //   setTBSalesReceiptHeader((pre) => ({
  //     ...pre,
  //     [name]: pre[name] === 1 ? 0 : 1,
  //   }));
  // };

  const handleClear = () => {
    setTBDocumentDimensionSalesReceipt(initDocumentDimensionSalesReceipt);
    //setdataNew([]);
  };

  const handleSubmit = async () => {
    setLoading(true);
    if (tbDocumentDimensionSalesReceipt.DimensionValueCode.length < 1) {
      setNotic({
        result: "error",
        message: "Giá trị phân tích bắt buộc nhập!",
      });
      setLoading(false);
      return;
    } else {
      let strcolin =
        "[Document No_],[Line No_],[Dimension Code],[Dimension Value Code],[Amount],[Description]";
      let strSQL = await AccessData.GetListColumnTableMultiDatabase(
        idsql,
        pwsql,
        ["Document Dimension"],
        [strcolin],
        [tbDocumentDimensionSalesReceipt],
        [["[Line No_]"]]
      );
      strSQL = strSQL.replaceAll("0_0[Line No_]0_", lineNo);
      // strSQL = strSQL.replaceAll(
      //   "0_0[Applies-to Doc_ No_]0_",
      //   AccessData.IsDBNULL(
      //     tbDocumentDimensionSalesReceipt.AppliestoDocNo.toString().replace(/,/g, "|"),
      //     ""
      //   )
      // );
      // if (dataLength > 0) {
      //   for (let i = 0; i < dataLength; i++) {
      //     strSQL = strSQL.replaceAll(`1${i}_0[Document No_]0_`, no);
      //   }
      // }
      let pC = await AccessData.SetDatabase(idsql, pwsql, strSQL);
      if (pC.value[0].toString() === "success") {
        ResetValueColumn();
        await GetListItem(PageF,docNo,lineNo);
        setNotic({
          result: "success",
          message: "Thêm mới thành công",
        });
        handleClear();
        setLoading(false);
        return { status: "success" };
      } else {
        setNotic({
          result: "error",
          message: `Lỗi không thể thêm mới??? ${pC.value[0].toString()}`,
        });
        setLoading(false);
      }
      setLoading(false);
    }
  };
  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-[#02c41c] hover:bg-green-600"
          title={<FaPlus size={18} color="#fff" title="Thêm mới dữ liệu" />}
          opens="add-row"
        ></Modal.Open>
        <Modal.Body
          name="add-row"
          title="Thêm mới dữ liệu"
          closeBtn
          titleBtn="Thêm mới"
          typeBtn="success"
          handleSubmit={handleSubmit}
          handleClear={handleClear}
        >
          <div className="flex flex-row flex-wrap items-center justify-start w-[800px] max-[799px]:w-full px-1">
            {/* <InputContainer><div className='w-1/4 pl-2'><Label name='Số:'/></div><div className='w-3/4 border-[#d6d6d6] border-b-[1px]'><Input id='No' name='No' value={tbSalesReceiptHeader.No} onChange={handleChange} /></div></InputContainer> */}
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã phân tích:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="DimensionCode"
                  //defaultValue={pUser1}
                  value={tbDocumentDimensionSalesReceipt.DimensionCode}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strDimensionCode}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Giá trị mã phân tích:" required />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="DimensionValueCode"
                  //defaultValue={pUser2}
                  value={tbDocumentDimensionSalesReceipt.DimensionValueCode}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strDimensionValueCode(
                    tbDocumentDimensionSalesReceipt.DimensionCode,
                    tbDocumentDimensionSalesReceipt.TableID
                  )}
                  trigger={tbDocumentDimensionSalesReceipt.DimensionCode}
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tên giá trị phân tích:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Description"
                  name="Description"
                  value={tbDocumentDimensionSalesReceipt.Description}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Số tiền:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Amount"
                  name="Amount"
                  value={tbDocumentDimensionSalesReceipt.Amount}
                  onChange={handleChange}
                  type="number"
                />
              </div>
            </InputContainer>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default AddNewRow;
