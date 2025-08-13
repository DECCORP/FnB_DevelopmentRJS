import InputContainer from "../../../../Container/InputContainer";
import { RiEdit2Line } from "react-icons/ri";
import Label from "../../../../Common/Label";
import SelectList from "../../../../Common/SelectList";
//import AccessData from '../../AccessData/AccessData';
import moment from "moment";
import { useState, useEffect } from "react";
import Modal from "../../../../Common/Modal";
import Input from "../../../../Common/Input";
import {
  CQMRoundWithCurrency,
  GetMaxLineNo,
  GetMaxRowID,
} from "../../../../../SQLQueries/ERP/Common";
import {
  strPaytoVendorNo,
  strVATBusinessPostingGroup,
  strVATProdPostingGroup,
} from "../../../../../SQLQueries/ERP/FA/PPVatInputLineQueries";
import isWithValuesColumns from "../../../../../SQLQueries/ERP/Common/isWithValuesColumns";
import isValueExistsInTablesMultiColumn from "../../../../../SQLQueries/ERP/Common/isValueExistsInTablesMultiColumn";
import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";

function UpdateRow({
  ResetValueColumn,
  GetListItem,
  PageF,
  itemSelect,
  parentRow,
  docNo,
  lineNo,
  amount,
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
  const [listGenJournalLine, setListGenJournalLine] = useState([]);
  const [UpdateGenJournalLine, setUpdateGenJournalLine] = useState("");

  const [tbPPVATInputLine, setTBPPVATInputLine] = useState(itemSelect);
  useEffect(() => {
    setTBPPVATInputLine(itemSelect);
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
    let r = { ...tbPPVATInputLine, [name]: value };
    let sql, data;
    let AccountName = "";
    let PurchaseVATAccount = "";
    let strUpdateGenJournalLine = "";
    switch (name) {
      case "ExternalDocumentNo":
        if (r.VATBaseAmount === 0) {
          r.VATBaseAmount = parentRow.AmountLCY;
        }
        sql = `select b.[VAT %] [VATPer],b.[Purchase VAT Account] [PurchaseVATAccount],a.[Name],a.[Address],a.[VAT Registration No_] [VATRegistrationNo],a.[VAT Bus_ Posting Group] [VATBusPostingGroup], c.[Name] [AccountName] from [vendor] a left join [VAT Posting Setup] b on a.[VAT Bus_ Posting Group]=b.[VAT Bus_ Posting Group]
        left join [G_L Account] c on c.[No_]=b.[Purchase VAT Account]
        where a.[No_]=N'${parentRow.No}' and b.[VAT Prod_ Posting Group]='${r.VATProdPostingGroup}' and b.[VAT Bus_ Posting Group]=N'${r.VATBusPostingGroup}'`;
        // data = [];
        data = await AccessData.GetDataBySQL(idsql, pwsql, sql);
        if (data.length > 0) {
          r.PaytoVendorNo = AccessData.IsDBNULL(parentRow.No, "");
          r.PaytoName = AccessData.IsDBNULL(data[0].Name, "");
          r.PaytoAddress = AccessData.IsDBNULL(data[0].Address, "");
          r.VATRegistrationNo = AccessData.IsDBNULL(
            data[0].VATRegistrationNo,
            ""
          );
          r.VATBusPostingGroup = AccessData.IsDBNULL(
            data[0].VATBusPostingGroup,
            ""
          );
          r.VATPer = AccessData.IsDBNULL(data[0].VATPer, 0);
          AccountName = AccessData.IsDBNULL(data[0].AccountName, "");
          PurchaseVATAccount = AccessData.IsDBNULL(
            data[0].PurchaseVATAccount,
            ""
          );
          r.VATAmount = await CQMRoundWithCurrency({
            number: r.VATBaseAmount * r.VATPer / 100,
            idsql,
            pwsql,
          });
          r.AmountIncludingVAT =
           r.VATAmount + r.VATBaseAmount;
        }
        if (r.VATPer > 0) {
          const result = await isValueExistsInTablesMultiColumn({
            id: idsql,
            pw: pwsql,
            tables: ["Gen_ Journal Line"],
            column: ["Document No_", "Applies-to Entry No_"],
            value: [r.DocumentNo, r.RowID],
          });
          let AmountLCY = await CQMRoundWithCurrency({
            number: r.VATBaseAmount * r.VATPer/ 100,
            idsql,
            pwsql,
          });
          if (result === "TRUE") {
            strUpdateGenJournalLine = `Update [Gen_ Journal Line] set [Amount (LCY)]=${AmountLCY},[Amount]=${AmountLCY}`;
            strUpdateGenJournalLine += ` where [Document No_]='${r.DocumentNo}' and [Applies-to Entry No_]='${r.RowID}'`;
            setUpdateGenJournalLine(strUpdateGenJournalLine);
          } else {
            let MaxLineNo = await GetMaxLineNo({
              tablename: "Gen_ Journal Line",
              docNo: docNo,
              idsql,
              pwsql,
            });
            const isValue = await isWithValuesColumns({
              id: idsql,
              pw: pwsql,
              tables1: "Gen_ Journal Line",
              tables2: "Purchase Payment Line",
            });
            let strSQLGenJournalLine = `select ${isValue} from [Purchase Payment Line] where [Document No_]='${docNo}' AND [Line No_]=${lineNo}`;
            let h = await AccessData.GetDataBySQL(
              idsql,
              pwsql,
              strSQLGenJournalLine
            );
            h[0].LineNo = MaxLineNo + 1;
            h[0].AppliestoEntryNo = await GetMaxRowID({
              id: idsql,
              pw: pwsql,
              tables: "VAT INPUT LINE",
            });
            h[0].AccountNo = PurchaseVATAccount;
            h[0].GLAccount = PurchaseVATAccount;
            h[0].BalanceGLAccount = parentRow.GLAccountNo;
            h[0].AccountName = AccountName;
            h[0].BalAccountName = AccountName;
            h[0].AmountLCY = AmountLCY;
            h[0].Amount = AmountLCY;
            setListGenJournalLine(h[0]);
          }
        }
        break;
      case "PaytoVendorNo":
        sql = `select b.[VAT %] [VATPer],b.[Purchase VAT Account] [PurchaseVATAccount],a.[Name],a.[Address],a.[VAT Registration No_] [VATRegistrationNo],a.[VAT Bus_ Posting Group] [VATBusPostingGroup], c.[Name] [AccountName] from [vendor] a left join [VAT Posting Setup] b on a.[VAT Bus_ Posting Group]=b.[VAT Bus_ Posting Group]
        left join [G_L Account] c on c.[No_]=b.[Purchase VAT Account]
        where a.[No_]=N'${r.PaytoVendorNo}' and b.[VAT Prod_ Posting Group]='${r.VATProdPostingGroup}' and b.[VAT Bus_ Posting Group]=N'${r.VATBusPostingGroup}'`;
        // data = [];
        data = await AccessData.GetDataBySQL(idsql, pwsql, sql);
        if (data.length > 0) {
          r.PaytoName = AccessData.IsDBNULL(data[0].Name, "");
          r.PaytoAddress = AccessData.IsDBNULL(data[0].Address, "");
          r.VATRegistrationNo = AccessData.IsDBNULL(
            data[0].VATRegistrationNo,
            ""
          );
          r.VATBusPostingGroup = AccessData.IsDBNULL(
            data[0].VATBusPostingGroup,
            ""
          );
          r.VATPer = AccessData.IsDBNULL(data[0].VATPer, 0);
          AccountName = AccessData.IsDBNULL(data[0].AccountName, "");
          PurchaseVATAccount = AccessData.IsDBNULL(
            data[0].PurchaseVATAccount,
            ""
          );
          r.VATAmount = await CQMRoundWithCurrency({
            number: r.VATBaseAmount * r.VATPer / 100,
            idsql,
            pwsql,
          });
          r.AmountIncludingVAT =
            r.VATAmount + r.VATBaseAmount;
        }
        break;
      case "VATBusPostingGroup":
      case "VATProdPostingGroup":
        sql = `select b.[VAT %] [VATPer] from [VAT Posting Setup] b 
        where b.[VAT Prod_ Posting Group]='${r.VATProdPostingGroup}' and b.[VAT Bus_ Posting Group]=N'${r.VATBusPostingGroup}'`;
        // data = [];
        data = await AccessData.GetDataBySQL(idsql, pwsql, sql);
        if (data.length > 0) {
          r.VATPer = AccessData.IsDBNULL(data[0].VATPer, 0);
          r.VATAmount = await CQMRoundWithCurrency({
            number: r.VATBaseAmount* r.VATPer / 100,
            idsql,
            pwsql,
          });
          r.AmountIncludingVAT =
            r.VATAmount + r.VATBaseAmount;
        }
        if (r.VATPer > 0) {
          let AmountLCY = await CQMRoundWithCurrency({
            number: r.VATBaseAmount * r.VATPer / 100,
            idsql,
            pwsql,
          });
          strUpdateGenJournalLine = `Update [Gen_ Journal Line] set [Amount (LCY)]=${AmountLCY},[Amount]=${AmountLCY}`;
          strUpdateGenJournalLine += ` where [Document No_]='${r.DocumentNo}' and [Applies-to Entry No_]='${r.RowID}'`;
          setUpdateGenJournalLine(strUpdateGenJournalLine);
        }
        break;
      case "VATPer":
      case "VATBaseAmount":
        if (r.VATBaseAmount === 0) {
          r.VATBaseAmount = parentRow.AmountLCY;
        }
        sql = `select b.[VAT %] [VATPer] from [VAT Posting Setup] b 
            where b.[VAT Prod_ Posting Group]='${r.VATProdPostingGroup}' and b.[VAT Bus_ Posting Group]=N'${r.VATBusPostingGroup}'`;
        // data = [];
        data = await AccessData.GetDataBySQL(idsql, pwsql, sql);
        if (data.length > 0) {
          r.VATPer = AccessData.IsDBNULL(data[0].VATPer, 0);
          r.VATAmount = await CQMRoundWithCurrency({
            number: r.VATBaseAmount * r.VATPer / 100,
            idsql,
            pwsql,
          });
          r.AmountIncludingVAT =
            r.VATAmount + r.VATBaseAmount;
        }
        if (r.VATPer > 0) {
          let AmountLCY = await CQMRoundWithCurrency({
            number: r.VATBaseAmount * r.VATPer / 100,
            idsql,
            pwsql,
          });
          strUpdateGenJournalLine = `Update [Gen_ Journal Line] set [Amount (LCY)]=${AmountLCY},[Amount]=${AmountLCY}`;
          strUpdateGenJournalLine += ` where [Document No_]='${r.DocumentNo}' and [Applies-to Entry No_]='${r.RowID}'`;
          setUpdateGenJournalLine(strUpdateGenJournalLine);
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
    setTBPPVATInputLine(dataTrigger);
    // setTBSalesReceiptHeader((pre) => ({
    //   ...pre,
    //   [name]: value,
    // }));
  };
  const handleSelect = async (name, value) => {
    const dataTrigger = await trigger(name, value);
    setTBPPVATInputLine(dataTrigger);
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
    setTBPPVATInputLine(itemSelect);
    ResetValueColumn();
  };

  const handleSubmit = async () => {
    setLoading(true);
    let datalength = Object.keys(listGenJournalLine).length;
    if (tbPPVATInputLine.PaytoVendorNo.length < 1) {
      setNotic({
        result: "error",
        message: "Ms nhà cung cấp bắt buộc nhập!",
      });
      setLoading(false);
      return;
    }
    if (tbPPVATInputLine.VATProdPostingGroup.length < 1) {
      setNotic({
        result: "error",
        message: "Nhóm thuế suất vat bắt buộc nhập!",
      });
      setLoading(false);
      return;
    }
    if (tbPPVATInputLine.VATPer.length < 1) {
      setNotic({
        result: "error",
        message: "Thuế suất bắt buộc nhập!",
      });
      setLoading(false);
      return;
    } else {
      let strUpdateVatInputLine, strAddGenJournalLine;
      strUpdateVatInputLine = `Update [VAT Input Line] set [External Document No_]='${tbPPVATInputLine.ExternalDocumentNo}',[Document Date]='${AccessData.IsDBNULL(moment(tbPPVATInputLine.DocumentDate).format("yyyy-MM-DD HH:mm"),moment(new Date()).format("yyyy-MM-DD HH:mm"))}',[VAT Description]=N'${tbPPVATInputLine.VATDescription}',[Pay-to Vendor No_]='${tbPPVATInputLine.PaytoVendorNo}',`;
      strUpdateVatInputLine += `[Pay-to Name]=N'${tbPPVATInputLine.PaytoName}',[Pay-to Address]=N'${tbPPVATInputLine.PaytoAddress}',[VAT Registration No_]='${tbPPVATInputLine.VATRegistrationNo}',[VAT Base Amount]=${tbPPVATInputLine.VATBaseAmount},[VAT %]=${tbPPVATInputLine.VATPer},[VAT Amount]=${tbPPVATInputLine.VATAmount},`;
      strUpdateVatInputLine += `[Amount Including VAT]=${tbPPVATInputLine.AmountIncludingVAT},[VAT Bus_ Posting Group]='${tbPPVATInputLine.VATBusPostingGroup}',[VAT Prod_ Posting Group]='${tbPPVATInputLine.VATProdPostingGroup}'`;
      strUpdateVatInputLine += ` where [RowID]=${tbPPVATInputLine.RowID};`;
      if (datalength > 0) {
        let strGenJournalLine =
          "[Account No_],[Account Type],[Amount],[Amount (LCY)],[Applies-to Doc_ No_],[Applies-to Doc_ Type],[Bank Address],[GL Account],[Balance GL Account],[Account Name],[Bal_ Account Name],[Applies-to Entry No_],";
        strGenJournalLine +=
          "[Bank Code],[Bank Name],[Certificate No_],[Currency Code],[Currency Factor],[Department Code],[Description],[Dimension],[Dimension Value],";
        strGenJournalLine +=
          "[Document Date],[Document No_],[Document Type],[Expiration Date],[External Document No_],[Issue Date],[Job No_],[Line No_],[No_],[Person Incharge],[Place Of Issue],";
        strGenJournalLine +=
          "[Prod_ Order No_],[Quantity],[Reason Code],[Responsibility Center],[Source Code],[Status],[Team Code],[Type],[Unit of Measure],[VAT %],[VAT Account No_],[VAT Amount],[VAT Base Amount],[VAT Bus_ Posting Group],[VAT Description],[VAT Prod_ Posting Group],[VAT Registration No_],[Working Steps],[WorkShop Code]";
        strAddGenJournalLine = await AccessData.GetListColumnTableMultiDatabase(
          idsql,
          pwsql,
          ["Gen_ Journal Line"],
          [strGenJournalLine],
          [listGenJournalLine]
        );
        strUpdateVatInputLine += strAddGenJournalLine;
      } else {
        strUpdateVatInputLine += UpdateGenJournalLine;
      }

     // console.log(strUpdateVatInputLine)
      let pC = await AccessData.SetDatabase(
        idsql,
        pwsql,
        strUpdateVatInputLine
      );
      if (pC.value[0].toString() === "success") {
        ResetValueColumn();
        await GetListItem(PageF, docNo, lineNo);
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
                <Label name="Số hóa đơn:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="ExternalDocumentNo"
                  name="ExternalDocumentNo"
                  value={tbPPVATInputLine.ExternalDocumentNo}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Ngày:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="DocumentDate"
                  type="date"
                  name="DocumentDate"
                  value={moment(tbPPVATInputLine.DocumentDate).format(
                    "yyyy-MM-DD"
                  )}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Diễn giải:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="VATDescription"
                  name="VATDescription"
                  value={tbPPVATInputLine.VATDescription}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Ms nhà cung cấp:" required />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="PaytoVendorNo"
                  //defaultValue={pUser1}
                  value={tbPPVATInputLine.PaytoVendorNo}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strPaytoVendorNo}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tên nhà cung cấp:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="PaytoName"
                  name="PaytoName"
                  value={tbPPVATInputLine.PaytoName}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Địa chỉ:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="PaytoAddress"
                  name="PaytoAddress"
                  value={tbPPVATInputLine.PaytoAddress}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã số thuế:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="VATRegistrationNo"
                  name="VATRegistrationNo"
                  value={tbPPVATInputLine.VATRegistrationNo}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Số tiền trước thuế:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="VATBaseAmount"
                  name="VATBaseAmount"
                  value={tbPPVATInputLine.VATBaseAmount}
                  onChange={handleChange}
                  type="number"
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Nhóm đối tượng vat:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="VATBusPostingGroup"
                  //defaultValue={pUser2}
                  value={tbPPVATInputLine.VATBusPostingGroup}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strVATBusinessPostingGroup}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Nhóm thuế suất vat:" required />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="VATProdPostingGroup"
                  //defaultValue={pUser2}
                  value={tbPPVATInputLine.VATProdPostingGroup}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strVATProdPostingGroup}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Thuế suất:" required />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="VATPer"
                  name="VATPer"
                  value={tbPPVATInputLine.VATPer}
                  onChange={handleChange}
                  type="number"

                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Số tiền gồm vat:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="AmountIncludingVAT"
                  name="AmountIncludingVAT"
                  value={tbPPVATInputLine.AmountIncludingVAT}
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
