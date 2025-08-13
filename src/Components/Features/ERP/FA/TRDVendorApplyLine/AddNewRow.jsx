import InputContainer from "../../../../Container/InputContainer";
import { FaPlus } from "react-icons/fa";
import Label from "../../../../Common/Label";
import SelectList from "../../../../Common/SelectList";
//import AccessData from '../../AccessData/AccessData';
import moment from "moment";
import { useState } from "react";
import Modal from "../../../../Common/Modal";
import Input from "../../../../Common/Input";
import { strDocumentNoApply } from "../../../../../SQLQueries/ERP/FA/TRDVendorApplyLineQueries";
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
  vendorNo,
  amount,
  amountlcy,
}) {
  //const [customer, setCustomer] = useState(initCustomer);
  // Sử dụng useAppContext để truyển state trực tiếp từ component cha đến component con bất kỳ
  // mà không cần truyền theo thứ tự qua từng components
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
  const [updatePurInvHeader, setUpdatePurInvHeader] = useState("");
  const initTRDVendorApplyLine = {
    //RowID: 0,
    PostingDate: moment(new Date()).format("yyyy-MM-DD HH:mm:ss"),
    DocumentType: 0,
    EntryNo: 0,
    DocumentNo: "",
    ExternalDocumentNo: "",
    AmountToApply: 0,
    AmountToApplyLCY: 0,
    DocumentTypeApply: 0,
    EntryNoApply: 0,
    DocumentNoApply: "",
    ExternalDocumentNoApply: "",
    AmountApplied: 0,
    AmountAppliedLCY: 0,
    UserID: userID,
    Description: "",
    VendorNo: vendorNo,
  };

  const [tbTRDVendorApplyLine, setTBTRDVendorApplyLine] = useState(
    initTRDVendorApplyLine
  );
  const trigger = async (name, value) => {
    // tạo nên 1 object trong đó có ...tbSalesReceiptHeader là để sao chép dữ liệu từ tbSalesReceiptHeader
    // và computed property  [name]: value --> trong đó key name sẽ nhận giá trị tên key là value
    let r = { ...tbTRDVendorApplyLine, [name]: value };
    let sql, data;
    let amoun2App = 0;
    let updatePurInvHeader = "";
  

    switch (name) {
      case "DocumentNoApply":
        let AmountLCY = 0;
        let LastPostingNo = "";
        // sql = `select a.[Posting Date] [PostingDate],a.[Last Posting No_] [LastPostingNo],b.Amount, b.[Amount (LCY)] [AmountLCY]
        //     from [Purchase Invoice Header] a left join (select b.[Document No_],sum(b.[Amount]) Amount, sum(b.[Quantity]*b.[Unit Cost (LCY)]) as [Amount (LCY)] from [Purchase Invoice Line] b
        //     where b.[Document No_]='${r.DocumentNoApply}' group by b.[Document No_]) b
        //     on a.[No_]=b.[Document No_]
        //     where a.[No_]='${r.DocumentNoApply}'`;
        // data = [];
        sql = `SELECT 
       (SELECT [Posting Date]
        FROM [Purchase Invoice Header] 
        WHERE [No_] = '${r.DocumentNoApply}') AS PostingDate,

       (SELECT [Last Posting No_]
        FROM [Purchase Invoice Header] 
        WHERE [No_] = '${r.DocumentNoApply}') AS [LastPostingNo],
     
        (SELECT SUM([Amount]) 
        FROM [Purchase Invoice Line] 
        WHERE [Document No_] = '${r.DocumentNoApply}') AS Amount`;

        data = await AccessData.GetDataBySQL(idsql, pwsql, sql);
        if (data.length > 0) {
          r.PostingDate = AccessData.IsDBNULL(data[0].PostingDate, "");
          r.AmountToApply = AccessData.IsDBNULL(data[0].Amount, 0);
          r.AmountToApplyLCY = AccessData.IsDBNULL(data[0].AmountLCY, 0);
          r.AmountApplied = AccessData.IsDBNULL(data[0].Amount, 0);
          r.AmountAppliedLCY = AccessData.IsDBNULL(data[0].AmountLCY, 0);
          AmountLCY = AccessData.IsDBNULL(data[0].AmountLCY, 0);
          LastPostingNo = AccessData.IsDBNULL(data[0].LastPostingNo, "");
        }
        sql = `SELECT 
        (SELECT SUM([Amount Applied]) 
        FROM [Vendor Apply Line] 
        WHERE [Document No_ Apply] = '${r.DocumentNoApply}') AS AppliedAmount,
     
        (SELECT SUM([Amount Applied (LCY)]) 
        FROM [Vendor Apply Line] 
        WHERE [Document No_ Apply] = '${r.DocumentNoApply}') AS AppliedAmountLCY,
     
        (SELECT SUM([Amount Applied (LCY)]) 
        FROM [Vendor Apply Line] 
        WHERE [Document No_] = '${docNo}') AS Amount`;
        // data = [];
        data = await AccessData.GetDataBySQL(idsql, pwsql, sql);
        if (data.length > 0) {
          r.AmountApplied =
            r.AmountApplied - AccessData.IsDBNULL(data[0].AppliedAmount, 0);
          r.AmountAppliedLCY =
            r.AmountAppliedLCY -
            AccessData.IsDBNULL(data[0].AppliedAmountLCY, 0);
          let amoun2App = AccessData.IsDBNULL(data[0].Amount, 0);
          if (amoun2App + r.AmountAppliedLCY > amountlcy) {
            setNotic({
              result: "error",
              message: `Tổng số tiền Áp TT đã vượt quá số tiền chi thanh toán !!`,
            });
            r.AmountApplied = amountlcy - amoun2App;
            r.AmountAppliedLCY = amountlcy - amoun2App;
          }
          r.Status = 0;
          updatePurInvHeader = `Update [Purchase Invoice Header] set `;
          if (data.length > 0) {
            if (
              AmountLCY -
                AccessData.IsDBNULL(data[0].AppliedAmountLCY, 0) -
                r.AmountAppliedLCY ===
              0
            )
              updatePurInvHeader += ` [Transaction Type]=1,`;
          } else {
            if (AmountLCY - r.AmountAppliedLCY === 0) {
              updatePurInvHeader += ` [Transaction Type]=1,`;
            }
          }
          if (LastPostingNo === "") {
            updatePurInvHeader += ` [Last Posting No_]='${docNo}'`;
          } else {
            updatePurInvHeader += ` [Last Posting No_]='${LastPostingNo}${docNo}'`;
          }
          updatePurInvHeader += ` where [No_]='${r.DocumentNoApply}';`;
          setUpdatePurInvHeader((prev) => prev + updatePurInvHeader);
        }
        break;
      case "AmountToApply":
        if (r.DocumentNoApply === "") {
          sql = `SELECT 
          (SELECT [Currency Factor]
           FROM [Purchase Payment Header] 
           WHERE [No_] = '${docNo}') AS currFactor,
           
          (SELECT SUM([Amount Applied (LCY)]) 
           FROM [Vendor Apply Line] 
           WHERE [Document No_] = '${docNo}') AS Amount`;
          // data = [];
          data = await AccessData.GetDataBySQL(idsql, pwsql, sql);
          if (data.length > 0) {
            r.AmountToApplyLCY =
              r.AmountToApply * AccessData.IsDBNULL(data[0].currFactor, 0);
            r.AmountApplied = r.AmountToApply;
            r.AmountAppliedLCY =
              r.AmountToApply * AccessData.IsDBNULL(data[0].currFactor, 0);
            amoun2App = AccessData.IsDBNULL(data[0].Amount, 0);
            if (amoun2App + r.AmountAppliedLCY > amountlcy) {
              setNotic({
                result: "error",
                message: `Tổng số tiền Áp TT đã vượt quá số tiền chi thanh toán !!`,
              });
              r.AmountApplied = amountlcy - amoun2App;
              r.AmountAppliedLCY = amountlcy - amoun2App;
            }
          }
        } else {
          sql = `SELECT sum([Amount]) Amount
           FROM [Purchase Invoice Line] 
           WHERE [Document No_] = '${r.DocumentNoApply}'`;
          data = await AccessData.GetDataBySQL(idsql, pwsql, sql);
          if (data.length > 0) {
            r.AmountToApply = AccessData.IsDBNULL(data[0].Amount, 0);
          }
        }
        break;
      case "AmountToApplyLCY":
        sql = `SELECT 
          (SELECT [Currency Factor]
           FROM [Purchase Payment Header] 
           WHERE [No_] = '${docNo}') AS currFactor,
           
          (SELECT SUM([Amount Applied (LCY)]) 
           FROM [Vendor Apply Line] 
           WHERE [Document No_] = '${docNo}') AS Amount`;
        // data = [];
        data = await AccessData.GetDataBySQL(idsql, pwsql, sql);
        if (data.length > 0) {
          if (AccessData.IsDBNULL(data[0].currFactor, 0) > 1) {
            r.AmountToApply =
              r.AmountToApplyLCY / AccessData.IsDBNULL(data[0].currFactor, 0);
            r.AmountApplied =
              r.AmountToApplyLCY / AccessData.IsDBNULL(data[0].currFactor, 0);
          }
          r.AmountAppliedLCY = r.AmountToApplyLCY;
          amoun2App = AccessData.IsDBNULL(data[0].Amount, 0);
          if (amoun2App + r.AmountAppliedLCY > amountlcy) {
            setNotic({
              result: "error",
              message: `Tổng số tiền Áp TT đã vượt quá số tiền chi thanh toán !!`,
            });
            r.AmountApplied = amountlcy - amoun2App;
            r.AmountAppliedLCY = amountlcy - amoun2App;
          }
        }
        break;
      case "AmountApplied":
        if (r.AmountApplied > r.AmountToApply) {
          r.AmountApplied = r.AmountToApply;
        }
        sql = `SELECT 
          (SELECT [Currency Factor]
           FROM [Purchase Payment Header] 
           WHERE [No_] = '${docNo}') AS currFactor,
           
          (SELECT SUM([Amount Applied]) 
           FROM [Vendor Apply Line] 
           WHERE [Document No_] = '${docNo}') AS Amount,
           
           (SELECT SUM([Amount Applied (LCY)]) 
           FROM [Vendor Apply Line] 
           WHERE [Document No_] = '${docNo}') AS AmountLCY
           `;
        // data = [];
        data = await AccessData.GetDataBySQL(idsql, pwsql, sql);
        if (data.length > 0) {
          r.AmountAppliedLCY =
            r.AmountApplied * AccessData.IsDBNULL(data[0].currFactor, 0);
          amoun2App = AccessData.IsDBNULL(data[0].Amount, 0);
          if (amoun2App + r.AmountApplied > amount) {
            r.AmountApplied = amount - amoun2App;
            r.AmountAppliedLCY =
              amountlcy - AccessData.IsDBNULL(data[0].AmountLCY, 0);
          }
          if (r.DocumentNoApply !== "") {
            sql = `SELECT SUM([Amount Applied]) AppliedAmout, SUM([Amount Applied (LCY)]) AppliedAmoutLCY
           FROM [Vendor Apply Line] 
           WHERE [Document No_ Apply] = '${r.DocumentNoApply}'`;
            data = await AccessData.GetDataBySQL(idsql, pwsql, sql);
            if (data.length > 0) {
              if (
                r.AmountToApply ===
                  AccessData.IsDBNULL(data[0].AppliedAmout, 0) &&
                r.AmountToApplyLCY ===
                  AccessData.IsDBNULL(data[0].AppliedAmoutLCY, 0)
              ) {
                updatePurInvHeader = `Update [Purchase Invoice Header] set`;
                updatePurInvHeader += ` [Transaction Type]=1`;
              } else {
                updatePurInvHeader = `Update [Purchase Invoice Header] set`;
                updatePurInvHeader += ` [Transaction Type]=0`;
              }
              updatePurInvHeader += ` where [No_]='${r.DocumentNoApply}';`;
              setUpdatePurInvHeader((prev) => prev + updatePurInvHeader);
            }
          }
        }
        break;
      case "AmountAppliedLCY":
        let check = 0;
        if (r.AmountAppliedLCY > r.AmountToApplyLCY) {
          setNotic({
            result: "error",
            message: `Số tiền Áp TT không được vượt quá số tiền hóa đơn`,
          });
          r.AmountAppliedLCY = r.AmountToApplyLCY;
        } else {
          sql = `
             SELECT SUM([Amount Applied (LCY)]) Amount FROM [Vendor Apply Line] WHERE [Document No_] = '${docNo}'`;
          // data = [];
          data = await AccessData.GetDataBySQL(idsql, pwsql, sql);
          if (data.length > 0) {
            amoun2App = AccessData.IsDBNULL(data[0].Amount, 0);
            if (amoun2App + r.AmountAppliedLCY > amountlcy) {
              setNotic({
                result: "error",
                message: `Số tiền Áp TT không được vượt quá Tổng tiền P Chi`,
              });
              r.AmountAppliedLCY = amountlcy - amoun2App;
              check = 1;
            } else {
              r.AmountApplied = r.AmountAppliedLCY;
            }
            if (r.DocumentNoApply !== "" && check === 0) {
              sql = `SELECT SUM([Amount Applied]) AppliedAmout, SUM([Amount Applied (LCY)]) AppliedAmoutLCY
             FROM [Vendor Apply Line] 
             WHERE [Document No_ Apply] = '${r.DocumentNoApply}'`;
              data = await AccessData.GetDataBySQL(idsql, pwsql, sql);
              if (data.length > 0) {
                if (
                  r.AmountToApply ===
                    AccessData.IsDBNULL(data[0].AppliedAmout, 0) &&
                  r.AmountToApplyLCY ===
                    AccessData.IsDBNULL(data[0].AppliedAmoutLCY, 0)
                ) {
                  updatePurInvHeader = `Update [Purchase Invoice Header] set`;
                  updatePurInvHeader += ` [Transaction Type]=1`;
                } else {
                  updatePurInvHeader = `Update [Purchase Invoice Header] set`;
                  updatePurInvHeader += ` [Transaction Type]=0`;
                }
                updatePurInvHeader += ` where [No_]='${r.DocumentNoApply}';`;
                setUpdatePurInvHeader((prev) => prev + updatePurInvHeader);
              }
            }
          }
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
    setTBTRDVendorApplyLine(dataTrigger);
    // setTBSalesReceiptHeader((pre) => ({
    //   ...pre,
    //   [name]: value,
    // }));
  };
  const handleSelect = async (name, value) => {
    const dataTrigger = await trigger(name, value);
    setTBTRDVendorApplyLine(dataTrigger);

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
    setTBTRDVendorApplyLine(initTRDVendorApplyLine);
    setUpdatePurInvHeader("");
  };

  const handleSubmit = async () => {
    setLoading(true);
    //let datalength = Object.keys(listGenJournalLine).length;
    if (tbTRDVendorApplyLine.AmountToApply.length < 1) {
      setNotic({
        result: "error",
        message: "Số tiền hóa đơn bắt buộc nhập!",
      });
      setLoading(false);
      return;
    }
    if (tbTRDVendorApplyLine.AmountToApplyLCY.length < 1) {
      setNotic({
        result: "error",
        message: "Số tiền trên hđ (vnđ) bắt buộc nhập!",
      });
      setLoading(false);
      return;
    }
    if (tbTRDVendorApplyLine.AmountApplied.length < 1) {
      setNotic({
        result: "error",
        message: "Số tiền thanh toán bắt buộc nhập!",
      });
      setLoading(false);
      return;
    }
    if (tbTRDVendorApplyLine.AmountAppliedLCY.length < 1) {
      setNotic({
        result: "error",
        message: "Số tiền t.toán (vnđ) bắt buộc nhập!",
      });
      setLoading(false);
      return;
    } else {
      let strcolin =
        "[Posting Date],[Document No_],[Amount To Apply],[Amount To Apply (LCY)],[Document No_ Apply],[External Document No_ Apply],[Amount Applied],[Amount Applied (LCY)],[User ID],[Description],[Vendor No_]";
      let strSQL = await AccessData.GetListColumnTableMultiDatabase(
        idsql,
        pwsql,
        ["Vendor Apply Line"],
        [strcolin],
        [tbTRDVendorApplyLine]
        //[["[Line No_]"]]
      );
      //strSQL = strSQL.replaceAll("0_0[Line No_]0_", lineNo);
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
// console.log(strSQL);
// console.log(updatePurInvHeader);

        let pC = await AccessData.SetDatabase(idsql, pwsql, strSQL+updatePurInvHeader);
        if (pC.value[0].toString() === "success") {
          ResetValueColumn();
          await GetListItem(PageF, docNo, vendorNo);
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
                <Label name="Ghi chú:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Description"
                  name="Description"
                  value={tbTRDVendorApplyLine.Description}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Chứng từ áp:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="DocumentNoApply"
                  //defaultValue={pUser1}
                  value={tbTRDVendorApplyLine.DocumentNoApply}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strDocumentNoApply(vendorNo)}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Số chứng từ ngoại:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="ExternalDocumentNoApply"
                  name="ExternalDocumentNoApply"
                  value={tbTRDVendorApplyLine.ExternalDocumentNoApply}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Số tiền hóa đơn:" required />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="AmountToApply"
                  name="AmountToApply"
                  value={tbTRDVendorApplyLine.AmountToApply}
                  onChange={handleChange}
                  type="number"
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Số tiền trên hđ (vnđ):" required />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="AmountToApplyLCY"
                  name="AmountToApplyLCY"
                  value={tbTRDVendorApplyLine.AmountToApplyLCY}
                  onChange={handleChange}
                  type="number"
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Số tiền thanh toán:" required />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="AmountApplied"
                  name="AmountApplied"
                  value={tbTRDVendorApplyLine.AmountApplied}
                  onChange={handleChange}
                  type="number"
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Số tiền t.toán (vnđ):" required />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="AmountAppliedLCY"
                  name="AmountAppliedLCY"
                  value={tbTRDVendorApplyLine.AmountAppliedLCY}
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
