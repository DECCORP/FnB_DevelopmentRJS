import InputContainer from "../../../../Container/InputContainer";
import { FaPlus } from "react-icons/fa";
import Label from "../../../../Common/Label";
import SelectList from "../../../../Common/SelectList";
//import AccessData from '../../AccessData/AccessData';
import moment from "moment";
import { useState } from "react";
import Modal from "../../../../Common/Modal";
import Input from "../../../../Common/Input";
import {
  strPaytoVendorNo,
  strVATBusinessPostingGroup,
  strVATProdPostingGroup,
} from "../../../../../SQLQueries/ERP/FA/PPVatInputLineQueries";
import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import {
  CQMRoundWithCurrency,
  GetMaxLineNo,
  GetMaxRowID,
} from "../../../../../SQLQueries/ERP/Common";
import isWithValuesColumns from "../../../../../SQLQueries/ERP/Common/isWithValuesColumns";
function AddNewRow({
  ResetValueColumn,
  GetListItem,
  PageF,
  //listDef,
  docNo,
  parentRow,
  lineNo,
  amount,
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
  const [listGenJournalLine, setListGenJournalLine] = useState([]);
  const initPPVATInputLine = {
    //RowID: 0,
    ExternalDocumentNo: "",
    DocumentDate: moment(new Date()).format("yyyy-MM-DD"),
    VATDescription: "",
    PaytoVendorNo: [],
    PaytoName: "",
    PaytoAddress: "",
    VATRegistrationNo: "",
    VATBaseAmount: 0,
    VATPer: 10,
    VATAmount: 0,
    AmountIncludingVAT: 0,
    DocumentNo: docNo,
    LineNo: lineNo,
    Status: 0,
    VATBusPostingGroup: "NOIDIA",
    VATProdPostingGroup: "VAT10",
    Status2: 0,
  };

  const [tbPPVATInputLine, setTBPPVATInputLine] = useState(initPPVATInputLine);
  const trigger = async (name, value) => {
    // tạo nên 1 object trong đó có ...tbSalesReceiptHeader là để sao chép dữ liệu từ tbSalesReceiptHeader
    // và computed property  [name]: value --> trong đó key name sẽ nhận giá trị tên key là value
    let r = { ...tbPPVATInputLine, [name]: value };
    let sql, data;
    let AccountName = "";
    let PurchaseVATAccount = "";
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
            h[0].AppliestoEntryNo =
              (await GetMaxRowID({
                id: idsql,
                pw: pwsql,
                tables: "VAT INPUT LINE",
              })) + 1;
            h[0].AccountNo = PurchaseVATAccount;
            h[0].GLAccount = PurchaseVATAccount;
            h[0].BalanceGLAccount = parentRow.GLAccountNo;
            h[0].AccountName = AccountName;
            h[0].BalAccountName = AccountName;
            h[0].AmountLCY = await CQMRoundWithCurrency({
              number: r.VATBaseAmount * r.VATPer / 100,
              idsql,
              pwsql,
            });
            h[0].Amount = await CQMRoundWithCurrency({
              number: r.VATBaseAmount * r.VATPer / 100,
              idsql,
              pwsql,
            });
            setListGenJournalLine(h[0]);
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
            number: r.VATBaseAmount * r.VATPer / 100,
            idsql,
            pwsql,
          });
          r.AmountIncludingVAT =
            r.VATAmount + r.VATBaseAmount;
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
    setTBPPVATInputLine(initPPVATInputLine);
    //setdataNew([]);
    setListGenJournalLine([]);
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
      let strcolin =
        "[External Document No_],[Document Date],[VAT Description],[Pay-to Vendor No_],[Pay-to Name],[Pay-to Address],[VAT Registration No_],[VAT Base Amount],[VAT %],[VAT Amount],[Amount Including VAT],[Document No_],[Line No_],[VAT Bus_ Posting Group],[VAT Prod_ Posting Group]";
      let strGenJournalLine =
        "[Account No_],[Account Type],[Amount],[Amount (LCY)],[Applies-to Doc_ No_],[Applies-to Doc_ Type],[Bank Address],[GL Account],[Balance GL Account],[Account Name],[Bal_ Account Name],[Applies-to Entry No_],";
      strGenJournalLine +=
        "[Bank Code],[Bank Name],[Certificate No_],[Currency Code],[Currency Factor],[Department Code],[Description],[Dimension],[Dimension Value],";
      strGenJournalLine +=
        "[Document Date],[Document No_],[Document Type],[Expiration Date],[External Document No_],[Issue Date],[Job No_],[Line No_],[No_],[Person Incharge],[Place Of Issue],";
      strGenJournalLine +=
        "[Prod_ Order No_],[Quantity],[Reason Code],[Responsibility Center],[Source Code],[Status],[Team Code],[Type],[Unit of Measure],[VAT %],[VAT Account No_],[VAT Amount],[VAT Base Amount],[VAT Bus_ Posting Group],[VAT Description],[VAT Prod_ Posting Group],[VAT Registration No_],[Working Steps],[WorkShop Code]";
      let strSQL = await AccessData.GetListColumnTableMultiDatabase(
        idsql,
        pwsql,
        datalength > 0
          ? ["VAT INPUT LINE", "Gen_ Journal Line"]
          : ["VAT INPUT LINE"],
        datalength > 0 ? [strcolin, strGenJournalLine] : [strcolin],
        datalength > 0
          ? [tbPPVATInputLine, listGenJournalLine]
          : [tbPPVATInputLine]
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
      //console.log(strSQL)
      let pC = await AccessData.SetDatabase(idsql, pwsql, strSQL);
      if (pC.value[0].toString() === "success") {
        ResetValueColumn();
        await GetListItem(PageF, docNo, lineNo);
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
                  value={tbPPVATInputLine.DocumentDate}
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

export default AddNewRow;
