import InputContainer from "../../../../Container/InputContainer";
import { RiEdit2Line } from "react-icons/ri";
import Label from "../../../../Common/Label";
import SelectList from "../../../../Common/SelectList";
import { useState, useEffect } from "react";
import Modal from "../../../../Common/Modal";
import Input from "../../../../Common/Input";

import { strDocumentNoApply } from "../../../../../SQLQueries/ERP/FA/TRDVendorApplyLineQueries";
import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";

function UpdateRow({
  ResetValueColumn,
  GetListItem,
  PageF,
  //listDef,
  docNo,
  parentRow,
  vendorNo,
  amount,
  amountlcy,
  itemSelect
}) {
  //const [customer, setCustomer] = useState(initCustomer);
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();

  const {
    id: idsql,
    pw: pwsql,
    UserID: userID,
    ResponsibilityCenter: resOrder,
    SourceCode: srcOrder,
  } = location.state.params.tb[0];
  const [updatePurInvHeader, setUpdatePurInvHeader] = useState("");


  const [tbTRDVendorApplyLine, setTBTRDVendorApplyLine] = useState(itemSelect);
  useEffect(() => {
    setTBTRDVendorApplyLine(itemSelect);
  }, [itemSelect?.RowID]);

  // const fetchLine = async () => {
  //   //setIsLoading(true);
  //   try {
  //     //lấy ra dữ liệu của bảng Sales Receipt Line và lấy ra max Line No_
  //     //max(Line No_) dùng để insert tiếp tục cho bảng Sales Receipt Line khi người dùng thêm số chứng từ
  //     let sql = `SELECT b.[MaxLine],* FROM [ViewSalesReceiptLine] a`;
  //     sql += ` cross join (select max([LineNo]) [MaxLine] from [ViewSalesReceiptLine]  where [DocumentNo]='${itemSelect.No}') b`;
  //     sql += ` where a.[DocumentNo]='${itemSelect.No}'`;
  //     const h = await AccessData.GetDataTable(idsql, pwsql, sql);
  //     setdataLine(h.value[0]);
  //     if (h.value[0].length > 0) {
  //       setCheckLine(h.value[0].length);
  //       setMaxLine(h.value[0][0].MaxLine);
  //     }
  //   } catch (err) {
  //     console.error(err);
  //   } finally {
  //     //setIsLoading(false);
  //   }
  // };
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
        WHERE [Document No_ Apply] = '${r.DocumentNoApply}' and [RowID]!=${itemSelect.RowID}) AS AppliedAmount,
     
        (SELECT SUM([Amount Applied (LCY)]) 
        FROM [Vendor Apply Line] 
        WHERE [Document No_ Apply] = '${r.DocumentNoApply}' and [RowID]!=${itemSelect.RowID}) AS AppliedAmountLCY,
     
        (SELECT SUM([Amount Applied (LCY)]) 
        FROM [Vendor Apply Line] 
        WHERE [Document No_] = '${docNo}' and [RowID]!=${itemSelect.RowID}) AS Amount`;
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
           WHERE [Document No_] = '${docNo}' and [RowID]!=${itemSelect.RowID}) AS Amount`;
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
           WHERE [Document No_] = '${docNo}' and [RowID]!=${itemSelect.RowID}) AS Amount`;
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
           WHERE [Document No_] = '${docNo}' and [RowID]!=${itemSelect.RowID}) AS Amount,
           
           (SELECT SUM([Amount Applied (LCY)]) 
           FROM [Vendor Apply Line] 
           WHERE [Document No_] = '${docNo}' and [RowID]!=${itemSelect.RowID}) AS AmountLCY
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
             SELECT SUM([Amount Applied (LCY)]) Amount FROM [Vendor Apply Line] WHERE [Document No_] = '${docNo}' and [RowID]!==${itemSelect.RowID}`;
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
    // if (name === "AppliestoDocNo") {
    //   setTBSalesReceiptHeader((c) => ({
    //     ...c,
    //     [name]: value.toString().replace(/,/g, "|"),
    //   }));
    // }
    // if (name === "BilltoCustomerNo") {
    //   setTBSalesReceiptHeader((c) => ({
    //     ...c,
    //     [name]: value,
    //     ["AppliestoDocNo"]: [],
    //   }));
    //   setdataNew([]);
    // }
  };

  const handleClear = () => {
    setTBTRDVendorApplyLine(itemSelect);
    ResetValueColumn();
    setUpdatePurInvHeader('')
  };

  const handleSubmit = async () => {
    setLoading(true);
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
    }  else {
      let strTRDVendorApplyLine;
      strTRDVendorApplyLine = `Update [Vendor Apply Line] set [Posting Date]='${tbTRDVendorApplyLine.PostingDate}',[Document No_ Apply]='${tbTRDVendorApplyLine.DocumentNoApply}',[Description]=N'${tbTRDVendorApplyLine.Description}',[Amount To Apply]=${tbTRDVendorApplyLine.AmountToApply},`;
      strTRDVendorApplyLine += `[Amount To Apply (LCY)]=${tbTRDVendorApplyLine.AmountToApplyLCY},[Amount Applied]=${tbTRDVendorApplyLine.AmountApplied},[Amount Applied (LCY)]=${tbTRDVendorApplyLine.AmountAppliedLCY},[External Document No_ Apply]=N'${tbTRDVendorApplyLine.ExternalDocumentNoApply}',[User ID]=N'${tbTRDVendorApplyLine.UserID}'`;
      strTRDVendorApplyLine += ` where [RowID]=${tbTRDVendorApplyLine.RowID};`;
   

    // console.log( strTRDVendorApplyLine+updatePurInvHeader)
      let pC = await AccessData.SetDatabase(
        idsql,
        pwsql,
        strTRDVendorApplyLine+updatePurInvHeader
      );
      if (pC.value[0].toString() === "success") {
        ResetValueColumn();
        await GetListItem(PageF, docNo, vendorNo);
        setNotic({
          result: "success",
          message: "Cập nhật thành công",
        });
        handleClear();
        setLoading(false);
        return { status: "success" };
      } else {
        setNotic({
          result: "error",
          message: `Lỗi không thể cập nhật??? ${pC.value[0].toString()}`,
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
          className="divbutonH bg-orange-300 hover:bg-orange-400"
          title={<RiEdit2Line size={18} color="#fff" title="Chỉnh sửa" />}
          opens="update-row"
        ></Modal.Open>
        <Modal.Body
          name="update-row"
          title="cập nhật dữ liệu"
          closeBtn
          titleBtn="Cập nhật"
          typeBtn="update"
          handleSubmit={handleSubmit}
          handleClear={handleClear}
        >
           <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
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

export default UpdateRow;
