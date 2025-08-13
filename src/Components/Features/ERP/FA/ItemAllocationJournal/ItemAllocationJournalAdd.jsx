import { useState } from "react";
import moment from "moment";
import { useLocation } from "react-router-dom";
import { useAppContext } from "../../../../../Context/AppProvider";
import { FaPlus } from "react-icons/fa";
import AccessData from "../../../../../AccessData/AccessData";
import { Modal } from "../../../../Common";
import RowInput from "../../../../Views/RowInput/RowInput";

function ItemAllocationJournalAdd({
  GetListDef,
  PageF,
  ReloadDataSelected,
}) {
  const location = useLocation();
  const { setLoading, setNotic } = useAppContext();
  const {
    id: idsql,
    pw: pwsql,
    UserID: UserID,
    SourceCode:SourceCode,
    ResponsibilityCenter:ResponsibilityCenter
  } = location.state.params.tb[0];
  const initState = {
    RowID: 0,
    JournalTemplateName: '',
    JournalBatchName: '',
    DocumentNo: '',
    Description: '',
    ItemNo: '',
    LineNo: 0,
    AllocationType: 0,
    DocumentType: 0,
    AccountType: 3,
    BalAccountType: 0,
    AccountNo: '',
    BalAccountNo: '',
    CurrencyCode: '',
    CurrencyFactor: 1,
    UnitCost: 0,
    Amount: 0,
    AmountLCY: 0,
    ExternalDocumentNo: '',
    DocumentDate: moment(new Date()).format('yyyy-MM-DD'),
    PostingDate: moment(new Date()).format('yyyy-MM-DD'),
    VATRegistrationNo: '',
    BilltoName: '',
    BilltoAddress: '',
    VATProdPostingGroup: '',
    VATBusPostingGroup: '',
    VATBaseAmount: 0,
    VATPer: 0,
    VATAmount: 0,
    VATDescription: '',
    OriginallyOrderedNo: '',
    AppliestoDocNo: '',
    AppliestoEntry: 0,
    Status: 0,
    SourceCode: '',
    ResponsibilityCenter: '',
    AppliestoDocType: 0,
    AppliestoEntryNo: 0,
    Open: 0,
    RowIDSeries: null,
    NoSeries: '',
    PostingNoSeries: ''
  };

  const [tbitem, setItem] = useState(initState);

  const HandlerRowInputChange = async (value, type, item) => {
    setLoading(true);
    if (parseInt(type) === 4) {
      if (item) {
        let t = item.item;
        setItem((pre) => ({
          ...pre,
          ["RowIDSeries"]: AccessData.IsDBNULL(value, 0),
          ["JournalTemplateName"]: AccessData.IsDBNULL(t.JournalTemplateName, ""),
          ["JournalBatchName"]: AccessData.IsDBNULL(t.Name, ""),
          ["NoSeries"]: AccessData.IsDBNULL(t.NoSeries, ""),
          ["PostingNoSeries"]: AccessData.IsDBNULL(t.PostingNoSeries, ""),
          ["SourceCode"]: AccessData.IsDBNULL(t.SourceCode, ""),
          ["ResponsibilityCenter"]: AccessData.IsDBNULL(t.ResponsibilityCenter, ""),
        }));
      }
    }
    else if (parseInt(type) === 11) {
      await GetListOrder("",AccessData.IsDBNULL(tbitem.BalAccountNo, '')); 
      setItem((pre) => ({
        ...pre,
        ["AccountType"]: AccessData.IsDBNULL(value, 0),
        ["AccountNo"]:''
      }));
    }
    else if (parseInt(type) === 12) {
      await GetListOrder(AccessData.IsDBNULL(tbitem.AccountNo, ''),""); 
      setItem((pre) => ({
        ...pre,
        ["BalAccountType"]: AccessData.IsDBNULL(value, 0),
        ["BalAccountNo"]:''
      }));
    }
    else if (parseInt(type) === 13) {      
      await GetListOrder(AccessData.IsDBNULL(value, ''),AccessData.IsDBNULL(tbitem.BalAccountNo, '')); 
      setItem((pre) => ({
        ...pre,
        ["AccountNo"]: AccessData.IsDBNULL(value, ''),
        ["OriginallyOrderedNo"]: '',
      }));
    }
    else if (parseInt(type) === 14) {
      await GetListOrder(AccessData.IsDBNULL(tbitem.AccountNo, ''),AccessData.IsDBNULL(value, '')); 
      setItem((pre) => ({
        ...pre,
        ["BalAccountNo"]: AccessData.IsDBNULL(value, ''),
      }));
    }
    else if (parseInt(type) === 9) {
      setItem((pre) => ({
        ...pre,
        ["AllocationType"]: AccessData.IsDBNULL(value, 0),
      }));
    }
    else if (parseInt(type) === 15) {
      if (item) {
        let t = item.item;
        let ft = AccessData.IsDBNULL(t.Factor, 1);
        if (ft <= 0) { ft = 1; }
        let AmtLCY = AccessData.IsDBNULL(tbitem.Amount, 0) * ft;
        let VATp = AccessData.IsDBNULL(tbitem.VATPer, 0);
        let VATBaseAmount = AmtLCY;
        let VATAmount = VATBaseAmount * (VATp / 100);
        setItem((pre) => ({
          ...pre,
          ["CurrencyCode"]: AccessData.IsDBNULL(value, ''),
          ["CurrencyFactor"]: ft,
          ["AmountLCY"]: AmtLCY,
          ["VATBaseAmount"]: VATBaseAmount,
          ["VATAmount"]: VATAmount,
        }));
      }
    }
    else if (parseInt(type) === 16) {
      let ft = AccessData.IsDBNULL(value, 1);
      if (ft <= 0) { ft = 1; }
      let AmtLCY = AccessData.IsDBNULL(tbitem.Amount, 0) * ft;
      let VATp = AccessData.IsDBNULL(tbitem.VATPer, 0);
      let VATBaseAmount = AmtLCY;
      let VATAmount = VATBaseAmount * (VATp / 100);
      setItem((pre) => ({
        ...pre,
        ["CurrencyFactor"]: ft,
        ["AmountLCY"]: AmtLCY,
        ["VATBaseAmount"]: VATBaseAmount,
        ["VATAmount"]: VATAmount,
      }));
    }
    else if (parseInt(type) === 18) {
      let AmtLCY = AccessData.IsDBNULL(value, 0) * AccessData.IsDBNULL(tbitem.CurrencyFactor, 0);
      let VATp = AccessData.IsDBNULL(tbitem.VATPer, 0);
      let VATBaseAmount = AmtLCY;
      let VATAmount = VATBaseAmount * (VATp / 100);
      setItem((pre) => ({
        ...pre,
        ["Amount"]: AccessData.IsDBNULL(value, 0),
        ["AmountLCY"]: AmtLCY,
        ["VATBaseAmount"]: VATBaseAmount,
        ["VATAmount"]: VATAmount,
      }));
    }
    else if (parseInt(type) === 6) {
      setItem((pre) => ({
        ...pre,
        ["Description"]: AccessData.IsDBNULL(value, ''),
      }));
    }
    else if (parseInt(type) === 21) {
      setItem((pre) => ({
        ...pre,
        ["DocumentDate"]: moment(value).format('yyyy-MM-DD'),
      }));
    }
    else if (parseInt(type) === 22) {
      setItem((pre) => ({
        ...pre,
        ["PostingDate"]: moment(value).format('yyyy-MM-DD'),
      }));
    }
    else if (parseInt(type) === 32) {
      setItem((pre) => ({
        ...pre,
        ["OriginallyOrderedNo"]: AccessData.IsDBNULL(value, ''),
      }));
    }
    setLoading(false);
  }
  const ListAccountType = AccessData.ListAccountTypeItemAllocationJournal;
  const ListAllocationType = AccessData.ListAllocationType;
  const [ListNoseries, setListNoseries] = useState([]);
  const GetListNoseries = async () => {
    let strSQL = `SELECT [RowID],[Journal Template Name] [JournalTemplateName],[Name],[Description],[Source Code] [SourceCode],[Responsibility Center] [ResponsibilityCenter],[No_ Series] [NoSeries],[Posting No_ Series] [PostingNoSeries] 
            FROM [Gen_ Journal Batch] WHERE 1=1          
            ${SourceCode !== "" ? (AccessData.CheckRangeLike(" AND ", "[Source Code]", SourceCode, 0)) : "AND [Source Code]=N'"+SourceCode+"'"}
            ${ResponsibilityCenter !== "" ? (AccessData.CheckRangeLike(" AND ", "[Responsibility Center]", ResponsibilityCenter, 0)) : "AND [Responsibility Center]=N'"+ResponsibilityCenter+"'"}`;
    let k = await AccessData.GetDataTable(idsql, pwsql, strSQL);
    if (k) {
      let p = k.value[0];
      if (p) {
        const ListData = p.map((item) => ({
          label: item.Description + " " + item.JournalTemplateName,
          value: item.RowID,
          item: item
        }));
        setListNoseries(ListData);
        if(p.length===1){
          setItem((pre) => ({
          ...pre,
          ["RowIDSeries"]: AccessData.IsDBNULL(p[0].RowID, 0),
          ["JournalTemplateName"]: AccessData.IsDBNULL(p[0].JournalTemplateName, ""),
          ["JournalBatchName"]: AccessData.IsDBNULL(p[0].Name, ""),
          ["NoSeries"]: AccessData.IsDBNULL(p[0].NoSeries, ""),
          ["PostingNoSeries"]: AccessData.IsDBNULL(p[0].PostingNoSeries, ""),
          ["SourceCode"]: AccessData.IsDBNULL(p[0].SourceCode, ""),
          ["ResponsibilityCenter"]: AccessData.IsDBNULL(p[0].ResponsibilityCenter, ""),
        }));
        }
      }
    }
  }
  const [ListOrder, setListOrder] = useState([]);
  const GetListOrder = async (AccountNo,BalAccountNo) => {
    setLoading(true);
    let strSQL = `SELECT a.[Originally Ordered No_] [Code],a.[Source No_] [SourceNo],a.[Source Type] [SourceType],
      CASE WHEN a.[Source Type] = 2 THEN c.[Name]
      WHEN a.[Source Type] = 3 THEN v.[Name]
      ELSE a.[Source No_] END AS [SourceName]
      FROM [Value Entry] a
      LEFT JOIN Customer c ON a.[Source Type] = 2 AND a.[Source No_] = c.[No_]
      LEFT JOIN Vendor v ON a.[Source Type] = 3 AND a.[Source No_] = v.[No_]
      WHERE (a.[Source No_] = N'${AccountNo}' OR a.[Source No_] = N'${BalAccountNo}') AND a.[Originally Ordered No_] != ''
      GROUP BY a.[Originally Ordered No_],a.[Source No_],a.[Source Type],v.[Name],c.[Name]
      ORDER BY a.[Originally Ordered No_],a.[Source No_],a.[Source Type],v.[Name],c.[Name];`;
    let k = await AccessData.GetDataTable(idsql, pwsql, strSQL);
    if (k) {
      let p = k.value[0];
      if (p) {
        const ListData = p.map((item) => ({
          label: item.Code + " " + item.SourceName,
          value: item.Code,
          item: item
        }));
        setListOrder(ListData);
      }
    }
    setLoading(false);
  }




  const handleClear = () => {
    setItem(initState);
  };

  const handleSubmit = async () => {
    setLoading(true);
    let message = '';
    let result = '';
    if (!tbitem.RowIDSeries || tbitem.RowIDSeries < 1) {
      result = "Error";
      message += "Bạn chưa chọn số chứng từ!!!.\r\n";
    }
    else if (!tbitem.AccountNo || tbitem.AccountNo.length < 1) {
      result = "Error";
      message += "Bạn chưa chọn đối tượng!!!.\r\n";
    }
    else if (!tbitem.BalAccountNo || tbitem.BalAccountNo.length < 1) {
      result = "Error";
      message += "Bạn chưa chọn đối tượng đối ứng!!!.\r\n";
    }
    else if (!tbitem.Amount || tbitem.Amount <= 0) {
      result = "Error";
      message += "Bạn chưa nhập số tiền!!!.\r\n";
    }
    // else if (!tbitem.OriginallyOrderedNo || tbitem.OriginallyOrderedNo.length < 1) {
    //   result = "Error";
    //   message += "Bạn chưa chọn số đơn hàng!!!.\r\n";
    // }
    if (result !== "") {
      setLoading(false);
      setNotic({
        result: result,
        message: message
      });
      return
    }
    else {
      let dn = await AccessData.GenerateOrderNo(idsql, pwsql, "", `AND l.[Code]='${tbitem.NoSeries}' AND l.[Series Code]='${tbitem.PostingNoSeries}'`);
      if (AccessData.IsDBNULL(dn, "") === "") {
        setNotic({
          result: "error",
          message: `Lỗi không thể tạo số chứng từ ${tbitem.PostingNoSeries} và ${tbitem.NoSeries}`,
        });
        setLoading(false);
      } else {
        let strcolin = `[Journal Template Name],[Journal Batch Name],[Document No_],[Description],[Allocation Type],[Document Type],[Account Type],[Bal_ Account Type],[Account No_],[Bal_ Account No_],[Currency Code],[Currency Factor],[Amount],[Amount (LCY)],[External Document No_],[Document Date],[Posting Date],[VAT Prod_ Posting Group],[VAT Bus_ Posting Group],[VAT Base Amount],[VAT %],[VAT Amount],[Originally Ordered No_],[Source Code],[Responsibility Center],[Login ID]`;
        let H = await AccessData.GetListColumnTableDatabase(idsql, pwsql, "Item Allocation Journal", strcolin);
        if (H) {
          let sql = H.value[0];
          sql = sql.replaceAll('_0Journal Template Name0_', AccessData.IsDBNULL(tbitem.JournalTemplateName, ''));
          sql = sql.replaceAll('_0Journal Batch Name0_', AccessData.IsDBNULL(tbitem.JournalBatchName, ''));
          sql = sql.replaceAll('_0Document No_0_', dn);
          sql = sql.replaceAll('_0Description0_', AccessData.IsDBNULL(tbitem.Description, ''));
          sql = sql.replaceAll('_0Allocation Type0_', AccessData.IsDBNULL(tbitem.AllocationType, 0));
          sql = sql.replaceAll('_0Document Type0_', AccessData.IsDBNULL(tbitem.DocumentType, 0));
          sql = sql.replaceAll('_0Account Type0_', AccessData.IsDBNULL(tbitem.AccountType, 0));
          sql = sql.replaceAll('_0Bal_ Account Type0_', AccessData.IsDBNULL(tbitem.BalAccountType, 0));
          sql = sql.replaceAll('_0Account No_0_', AccessData.IsDBNULL(tbitem.AccountNo, ''));
          sql = sql.replaceAll('_0Bal_ Account No_0_', AccessData.IsDBNULL(tbitem.BalAccountNo, ''));
          sql = sql.replaceAll('_0Currency Code0_', AccessData.IsDBNULL(tbitem.CurrencyCode, ''));
          sql = sql.replaceAll('_0Currency Factor0_', AccessData.IsDBNULL(tbitem.CurrencyFactor, 0));
          sql = sql.replaceAll('_0Amount0_', AccessData.IsDBNULL(tbitem.Amount, 0));
          sql = sql.replaceAll('_0Amount (LCY)0_', AccessData.IsDBNULL(tbitem.AmountLCY, 0));
          sql = sql.replaceAll('_0External Document No_0_', AccessData.IsDBNULL(tbitem.ExternalDocumentNo, ''));
          sql = sql.replaceAll('_0Document Date0_', moment(tbitem.DocumentDate).format('yyyy-MM-DD'));
          sql = sql.replaceAll('_0Posting Date0_', moment(tbitem.PostingDate).format('yyyy-MM-DD'));
          sql = sql.replaceAll('_0VAT Prod_ Posting Group0_', AccessData.IsDBNULL(tbitem.VATProdPostingGroup, ''));
          sql = sql.replaceAll('_0VAT Bus_ Posting Group0_', AccessData.IsDBNULL(tbitem.VATBusPostingGroup, ''));
          sql = sql.replaceAll('_0VAT Base Amount0_', AccessData.IsDBNULL(tbitem.VATBaseAmount, 0));
          sql = sql.replaceAll('_0VAT %0_', AccessData.IsDBNULL(tbitem.VATPer, 0));
          sql = sql.replaceAll('_0VAT Amount0_', AccessData.IsDBNULL(tbitem.VATAmount, 0));
          sql = sql.replaceAll('_0Originally Ordered No_0_', AccessData.IsDBNULL(tbitem.OriginallyOrderedNo, ''));
          sql = sql.replaceAll('_0Source Code0_', AccessData.IsDBNULL(tbitem.SourceCode, ''));
          sql = sql.replaceAll('_0Responsibility Center0_', AccessData.IsDBNULL(tbitem.ResponsibilityCenter, ''));
          sql = sql.replaceAll('_0Login ID0_', AccessData.IsDBNULL(UserID, ''));
          let pC = await AccessData.SetDatabase(idsql, pwsql, sql);

          if (pC.value[0].toString() === "success") {
            await GetListDef(PageF);
            await ReloadDataSelected(dn);
            setNotic({
              result: "success",
              message: `Bạn đã tạo mới ${dn} thành công!!!`,
            });
            handleClear();
            setLoading(false);
            return { status: "success" };
          } else {
            setNotic({
              result: "error",
              message: `Lỗi không thể tạo mới??? ${pC.value[0].toString()}`,
            });
            setLoading(false);
          }
        }
      }
    }
  };
  const [listGLAccount, setListGLAccount] = useState([]);
  const [listEmployee, setListEmployee] = useState([]);
  const [listCustomer, setListCustomer] = useState([]);
  const [listVendor, setListVendor] = useState([]);
  const [listBankAccount, setListBankAccount] = useState([]);
  const [listCurrency, setListCurrency] = useState([]);
  const LoadData = async () => {
    setLoading(true);
    await GetListNoseries();
    let OSc = " AND a.[Account Type]=0 AND a.[Direct Posting]=1 ";
    let h = await AccessData.GetListGLAccount(idsql, pwsql, OSc);
    if (h) {
      let l = h.value[0];
      setListGLAccount(l);
    }
    OSc = "";
    h = await AccessData.GetListEmployee(idsql, pwsql, OSc);
    if (h) {
      let l = h.value[0];
      setListEmployee(l);
    }
    OSc = "";
    h = await AccessData.GetListCustomer(idsql, pwsql, OSc);
    if (h) {
      let l = h.value[0];
      setListCustomer(l);
    }
    OSc = "";
    h = await AccessData.GetListVendor(idsql, pwsql, OSc);
    if (h) {
      let l = h.value[0];
      setListVendor(l);
    }
    OSc = "";
    h = await AccessData.GetListBankAccount(idsql, pwsql, OSc);
    if (h) {
      let l = h.value[0];
      setListBankAccount(l);
    }
    OSc = "";
    h = await AccessData.GetListCurrency(idsql, pwsql, OSc);
    if (h) {
      let l = h.value[0];
      setListCurrency(l);
    }    
    setLoading(false);
  }

  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-[#02c41c] hover:bg-green-600"
          title={<FaPlus size={18} color="#fff" title="Tạo mới phiếu phân bổ chi phí" />}
          opens="add-001"
        ></Modal.Open>
        <Modal.Body
          name="add-001"
          title="Tạo mới phiếu phân bổ chi phí"
          closeBtn
          titleBtn="Thêm mới"
          typeBtn="success"
          handleSubmit={handleSubmit}
          handleClear={handleClear}
          handleLoad={LoadData}
          loadData={true}
        >
          <div className="flex flex-row flex-wrap items-center justify-start w-[800px] max-[799px]:w-full px-1">
            <div className='dv0'><RowInput valueinput={tbitem.RowIDSeries} List={ListNoseries} type={0} params={{ readOnly: false, require: "(*)",showSearch:true, allowClear: false, type: 4, kind: 'selectwitem', id: 'RowI4', mode: '', title: 'Số chứng từ', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: '', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='dv0'><RowInput valueinput={tbitem.Description} List={null} type={0} params={{ readOnly: false, allowClear: false, type: 6, kind: 'textarea', id: 'RowI6', mode: '', title: 'Ghi chú', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='dv0'><RowInput valueinput={tbitem.PostingDate} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 22, kind: 'date', id: 'RowI22', mode: '', title: 'Ngày ghi sổ', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='dv0'><RowInput valueinput={tbitem.DocumentDate} List={null} type={0} params={{ readOnly: false, allowClear: false, type: 21, kind: 'date', id: 'RowI21', mode: '', title: 'Ngày chứng từ', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='dv0'><RowInput valueinput={tbitem.AccountType} List={ListAccountType} type={0} params={{ readOnly: false, allowClear: false, type: 11, kind: 'select', id: 'RowI11', mode: '', title: 'Loại đối tượng', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: '', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='dv0'><RowInput valueinput={tbitem.AccountNo} List={tbitem.AccountType === 0 ? listGLAccount : tbitem.AccountType === 1 ? listBankAccount : tbitem.AccountType === 2 ? listCustomer : tbitem.AccountType === 3 ? listVendor : tbitem.AccountType === 5 ? listEmployee : null} type={0} params={{ readOnly: false, require: "(*)",showSearch:true, allowClear: false, type: 13, kind: 'select', id: 'RowI13', mode: '', title: 'Mã đối tượng', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: '', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='dv0'><RowInput valueinput={tbitem.BalAccountType} List={ListAccountType} type={0} params={{ readOnly: false, allowClear: false, type: 12, kind: 'select', id: 'RowI12', mode: '', title: 'Loại ĐT đối ứng', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: '', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='dv0'><RowInput valueinput={tbitem.BalAccountNo} List={tbitem.BalAccountType === 0 ? listGLAccount : tbitem.BalAccountType === 1 ? listBankAccount : tbitem.BalAccountType === 2 ? listCustomer : tbitem.BalAccountType === 3 ? listVendor : tbitem.BalAccountType === 5 ? listEmployee : null} type={0} params={{ readOnly: false, require: "(*)",showSearch:true, allowClear: false, type: 14, kind: 'select', id: 'RowI14', mode: '', title: 'Mã ĐT đối ứng', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: '', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='dv0'><RowInput valueinput={tbitem.Amount} List={null} type={0} params={{ readOnly: false, require: "(*)", allowClear: false, type: 18, kind: 'decimal', id: 'RowI18', mode: '', title: 'Số tiền', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2 font-bold text-right' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='dv0'><RowInput valueinput={tbitem.CurrencyCode} List={listCurrency} type={0} params={{ readOnly: false, require: "(*)", allowClear: false, type: 15, kind: 'selectwitem', id: 'RowI15', mode: '', title: 'Tiền tệ', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: '', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='dv0'><RowInput valueinput={tbitem.CurrencyFactor} List={null} type={0} params={{ readOnly: false, require: "(*)", allowClear: false, type: 16, kind: 'decimal', id: 'RowI16', mode: '', title: 'Tỷ giá', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='dv0'><RowInput valueinput={tbitem.AllocationType} List={ListAllocationType} type={0} params={{ readOnly: false, allowClear: false, type: 9, kind: 'select', id: 'RowI9', mode: '', title: 'Loại phân bổ', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: '', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='dv0'><RowInput valueinput={tbitem.OriginallyOrderedNo} List={ListOrder} type={0} params={{ readOnly: false,showSearch:true, allowClear: false, type: 32, kind: 'select', id: 'RowI32', mode: 'multiple', title: 'Số đơn hàng', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: '', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='dv0'><RowInput valueinput={tbitem.ResponsibilityCenter} List={null} type={0} params={{ readOnly: true, require: "(*)", allowClear: false, type: 37, kind: 'select', id: 'RowI37', mode: '', title: 'TTPP', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: '', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='dv0'><RowInput valueinput={tbitem.SourceCode} List={null} type={0} params={{ readOnly: true, require: "(*)", allowClear: false, type: 36, kind: 'select', id: 'RowI36', mode: '', title: 'Chi nhánh', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: '', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
            {/* <div className='dv0'><RowInput valueinput={tbitem.RowID} List={null} type={0} params={{ readOnly:false, allowClear: false, type: 2, kind: 'int', id: 'RowI2', mode: '', title: 'RowID', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='dv0'><RowInput valueinput={tbitem.JournalTemplateName} List={null} type={0} params={{ readOnly:false, allowClear: false, type: 3, kind: 'input', id: 'RowI3', mode: '', title: 'Journal Template Name', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='dv0'><RowInput valueinput={tbitem.DocumentNo} List={null} type={0} params={{ readOnly:false, allowClear: false, type: 5, kind: 'input', id: 'RowI5', mode: '', title: 'Document No_', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='dv0'><RowInput valueinput={tbitem.ItemNo} List={null} type={0} params={{ readOnly:false, allowClear: false, type: 7, kind: 'input', id: 'RowI7', mode: '', title: 'Item No_', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='dv0'><RowInput valueinput={tbitem.LineNo} List={null} type={0} params={{ readOnly:false, allowClear: false, type: 8, kind: 'int', id: 'RowI8', mode: '', title: 'Line No_', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='dv0'><RowInput valueinput={tbitem.DocumentType} List={null} type={0} params={{ readOnly:false, allowClear: false, type: 10, kind: 'int', id: 'RowI10', mode: '', title: 'Document Type', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='dv0'><RowInput valueinput={tbitem.UnitCost} List={null} type={0} params={{ readOnly:false, allowClear: false, type: 17, kind: 'decimal', id: 'RowI17', mode: '', title: 'Unit Cost', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='dv0'><RowInput valueinput={tbitem.AmountLCY} List={null} type={0} params={{ readOnly:false, allowClear: false, type: 19, kind: 'decimal', id: 'RowI19', mode: '', title: 'Amount (LCY)', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='dv0'><RowInput valueinput={tbitem.ExternalDocumentNo} List={null} type={0} params={{ readOnly:false, allowClear: false, type: 20, kind: 'input', id: 'RowI20', mode: '', title: 'External Document No_', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='dv0'><RowInput valueinput={tbitem.VATRegistrationNo} List={null} type={0} params={{ readOnly:false, allowClear: false, type: 23, kind: 'input', id: 'RowI23', mode: '', title: 'VAT Registration No_', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='dv0'><RowInput valueinput={tbitem.BilltoName} List={null} type={0} params={{ readOnly:false, allowClear: false, type: 24, kind: 'input', id: 'RowI24', mode: '', title: 'Bill to Name', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='dv0'><RowInput valueinput={tbitem.BilltoAddress} List={null} type={0} params={{ readOnly:false, allowClear: false, type: 25, kind: 'input', id: 'RowI25', mode: '', title: 'Bill to Address', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='dv0'><RowInput valueinput={tbitem.VATProdPostingGroup} List={null} type={0} params={{ readOnly:false, allowClear: false, type: 26, kind: 'input', id: 'RowI26', mode: '', title: 'VAT Prod_ Posting Group', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='dv0'><RowInput valueinput={tbitem.VATBusPostingGroup} List={null} type={0} params={{ readOnly:false, allowClear: false, type: 27, kind: 'input', id: 'RowI27', mode: '', title: 'VAT Bus_ Posting Group', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='dv0'><RowInput valueinput={tbitem.VATBaseAmount} List={null} type={0} params={{ readOnly:false, allowClear: false, type: 28, kind: 'decimal', id: 'RowI28', mode: '', title: 'VAT Base Amount', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='dv0'><RowInput valueinput={tbitem.VATPer} List={null} type={0} params={{ readOnly:false, allowClear: false, type: 29, kind: 'decimal', id: 'RowI29', mode: '', title: 'VAT %', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='dv0'><RowInput valueinput={tbitem.VATAmount} List={null} type={0} params={{ readOnly:false, allowClear: false, type: 30, kind: 'decimal', id: 'RowI30', mode: '', title: 'VAT Amount', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='dv0'><RowInput valueinput={tbitem.VATDescription} List={null} type={0} params={{ readOnly:false, allowClear: false, type: 31, kind: 'input', id: 'RowI31', mode: '', title: 'VAT Description', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='dv0'><RowInput valueinput={tbitem.AppliestoDocNo} List={null} type={0} params={{ readOnly:false, allowClear: false, type: 33, kind: 'input', id: 'RowI33', mode: '', title: 'Applies to Doc_ No_', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='dv0'><RowInput valueinput={tbitem.AppliestoEntry} List={null} type={0} params={{ readOnly:false, allowClear: false, type: 34, kind: 'int', id: 'RowI34', mode: '', title: 'Applies to Entry', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='dv0'><RowInput valueinput={tbitem.Status} List={null} type={0} params={{ readOnly:false, allowClear: false, type: 35, kind: 'int', id: 'RowI35', mode: '', title: 'Status', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='dv0'><RowInput valueinput={tbitem.AppliestoDocType} List={null} type={0} params={{ readOnly:false, allowClear: false, type: 38, kind: 'int', id: 'RowI38', mode: '', title: 'Applies to Doc_ Type', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='dv0'><RowInput valueinput={tbitem.AppliestoEntryNo} List={null} type={0} params={{ readOnly:false, allowClear: false, type: 39, kind: 'int', id: 'RowI39', mode: '', title: 'Applies to Entry No_', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
            <div className='dv0'><RowInput valueinput={tbitem.Open} List={null} type={0} params={{ readOnly:false, allowClear: false, type: 40, kind: 'int', id: 'RowI40', mode: '', title: 'Open', bgstyle1: 'div2', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div> */}

          </div>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default ItemAllocationJournalAdd;
