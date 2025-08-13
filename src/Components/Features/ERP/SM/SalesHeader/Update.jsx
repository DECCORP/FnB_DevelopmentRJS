import { useEffect, useState } from "react";
import {RiEdit2Line} from "react-icons/ri";
import InputContainer from "../../../../Container/InputContainer";
import { Label, Modal, Input } from "../../../../Common";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import AccessData from "../../../../../AccessData/AccessData";
import RowInput from "../../../../Views/RowInput/RowInput";
import moment from "moment";

function Update({
  ResetValueColumn,
  GetListDef,
  PageF,
  itemSelect,
  LoadDataSelected
}) {
  //const [report, setReport] = useState({});
  const [SalesHeader, setSalesHeader] = useState(itemSelect);
  //console.log("ItemSelect Data:", itemSelect);
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();
  // const { id: idsql, pw: pwsql, UserID: userID } = location.state.params.tb[0];
  const {
    id: idsql,
    pw: pwsql,
    UserID: userID,
  } = location.state.params.tb[0];

  const handleChange = async (e) => {
    const { name, value } = e.target;
    if (name === "PostingDate") {
        let ps = moment(value).format('yyyy-MM-DD');
        let ptc = AccessData.IsDBNULL(SalesHeader.PaymentTermsCode, "");
        let DueDate = ps;
        let DueDateCalculation = 0;
        if (ptc !== "") {
            let p = await AccessData.GetPaymentTermsSetup(idsql, pwsql, ptc);
            if (p) {
                let t = p.value[0][0];
                DueDateCalculation = parseInt(AccessData.IsDBNULL(t.DueDateCalculation, 0));
                DueDate = moment(ps).add(DueDateCalculation, 'days').format('yyyy-MM-DD');
            }
        }

        setSalesHeader((pre) => ({
            ...pre,
            [name]: ps,
            ["DocumentDate"]: ps,
            ["DueDate"]: DueDate,
        }));
    }
    else if (name === "DocumentDate") {
        let dd = moment(value).format('yyyy-MM-DD');
        let ptc = AccessData.IsDBNULL(SalesHeader.PaymentTermsCode, "");
        let DueDate = dd;
        let DueDateCalculation = 0;
        if (ptc !== "") {
            let p = await AccessData.GetPaymentTermsSetup(idsql, pwsql, ptc);
            if (p) {
                let t = p.value[0][0];
                DueDateCalculation = parseInt(AccessData.IsDBNULL(t.DueDateCalculation, 0));
                DueDate = moment(dd).add(DueDateCalculation, 'days').format('yyyy-MM-DD');
            }
        }
        setSalesHeader((pre) => ({
            ...pre,
            [name]: dd,
            ["DueDate"]: DueDate,
        }));
    }
    else {

        setSalesHeader((pre) => ({
            ...pre,
            [name]: value,
        }));
    }
};

  const handleSelect = async (name, value, item) => {
    if (name === "SelltoCustomerNo") {
      let sc = 0;
      let VATBus = "";
      //let Cpg = "";
      let ad = "";
      let pn = "";
      let pmc = "";
      let ptc = "";
      let area = "";
      if (item) {
        let t = item.item;
        sc = AccessData.IsDBNULL(t.Caution, 0);
        VATBus = AccessData.IsDBNULL(t.VATBusPostingGroup, "");
        //Cpg = AccessData.IsDBNULL(t.CustomerPriceGroup,"");
        ad = AccessData.IsDBNULL(t.Address, "");
        pn = AccessData.IsDBNULL(t.PhoneNo, "");
        pmc = AccessData.IsDBNULL(t.PaymentMethodCode, "");
        ptc = AccessData.IsDBNULL(t.PaymentTermsCode, "");
        area = AccessData.IsDBNULL(t.ReminderTermsCode, "");
      }
      setSalesHeader((prev) => ({
        ...prev,
        [name]: value,
        ["SelltoCustomerName"]: value,
        ["BilltoCustomerNo"]: value,
        ["InvoiceCustomerCode"]: value,
        ["ScrapPercent"]: sc,
        ["ShiptoAddress"]: ad,
        ["SelltoContact"]: pn,
        ["VATBusPostingGroup"]: VATBus,
        //["CustomerPriceGroup"]: Cpg,
        ["PaymentMethodCode"]: pmc,
        ["PaymentTermsCode"]: ptc,
        ["Area"]: area,

      }));



    } else if (name === "CurrencyCode") {
      let cf = 1;
      if (item) {
        let t = item.item;
        cf = parseFloat(AccessData.IsDBNULL(t.Factor, 1));
      }
      setSalesHeader((prev) => ({
        ...prev,
        [name]: value,
        ["CurrencyFactor"]: cf,
      }));
    } else if (name === "PaymentTermsCode") {
      let v = AccessData.IsDBNULL(value, "");
      let DocumentDate = moment(SalesHeader.DocumentDate).format('yyyy-MM-DD');
      let DueDate = DocumentDate;
      if (item) {
        let t = item.item;
        let DueDateCalculation = parseInt(AccessData.IsDBNULL(t.DueDateCalculation, 0));
        DueDate = moment(DocumentDate).add(DueDateCalculation, 'days').format('yyyy-MM-DD');
      }
      setSalesHeader((pre) => ({
        ...pre,
        [name]: v,
        ["DueDate"]: DueDate,
      }));
    } else {
      setSalesHeader((prev) => ({
        ...prev,
        [name]: value,
      }));


    }
  };
  const tb = "Sales Header";

  const handleClear = () => {
    setSalesHeader(itemSelect);
  };

  const handleSubmit = async () => {
    
    if(SalesHeader===itemSelect){return { status: "success" };}//Không có thay đổi
    setLoading(true);
    if (SalesHeader.No.length < 1) {
      //console.log('SalesHeader.No: ' + SalesHeader.No);
      setNotic({
        result: "error",
        message: "Số không được bỏ trống!",
      });
      setLoading(false);
      return;
    }
    else if (SalesHeader.BilltoCustomerNo.length < 1 || SalesHeader.BilltoCustomerNo === "") {
      setNotic({
        result: "error",
        message: "Mã Khách hàng thanh toán không được bỏ trống!",
      });
      setLoading(false);
      return;
    }
    else if (SalesHeader.CurrencyCode.length < 1 || SalesHeader.CurrencyCode === "" || parseFloat(SalesHeader.CurrencyFactor) < 1) {
      setNotic({
        result: "error",
        message: "Tiền tệ không được bỏ trống hoặc tỷ giá phải > 0!",
      });
      setLoading(false);
      return;
    }
    else if (SalesHeader.LocationCode.length < 1 || SalesHeader.LocationCode==="" 
            || SalesHeader.ResponsibilityCenter.length < 1 || SalesHeader.ResponsibilityCenter===""
            || SalesHeader.SourceCode.length < 1 || SalesHeader.SourceCode==="") {
            setNotic({
                result: "error",
                message: "Mã kho hoặc TTPP hoặc Chi nhánh không được bỏ trống!",
            });
            setLoading(false);
            return;
        }
    else {
      let strSQL = `
      UPDATE [${tb}] 
      SET          
          [Posting Description] = N'${SalesHeader.PostingDescription}',    
          [External Document No_] = N'${SalesHeader.ExternalDocumentNo}',
          [Document Date] = '${SalesHeader.DocumentDate}',
          [Bill-to Customer No_] = N'${SalesHeader.BilltoCustomerNo}',
          [Login ID] = N'${userID}'
      WHERE 
          [RowID] = N'${itemSelect.RowID}';
  `;
      let tbl = "Sales Order Line";
      let updateL = "";
      updateL = ``;
      if(SalesHeader.BilltoCustomerNo !== itemSelect.BilltoCustomerNo){   
        if(updateL!==""){
          updateL += `,[Bill-to Customer No_]=N'${SalesHeader.BilltoCustomerNo}'`;
        }else{
          updateL = `UPDATE [${tbl}] set [Sell-to Customer No_]=N'${SalesHeader.BilltoCustomerNo}'`;
        }   
      }
      if(updateL!==""){
        updateL += `WHERE [Document No_]=N'${itemSelect.No}';`;
      }
      const pC = await AccessData.SetDatabase(idsql, pwsql, strSQL);

      if (pC.value[0].toString() === "success") {
        ResetValueColumn();
        await GetListDef(PageF);
        setLoading(false);
        setNotic({
          result: "success",
          message: `Cập nhật thông tin ${SalesHeader.No} thành công!!!`,
        });        
        await LoadDataSelected(SalesHeader.No);
        setLoading(false);
        return { status: "success" };
      } else {
        setNotic({
          result: "error",
          message: `Lỗi không thể cập nhật??? ${pC.value[0]}`,
        });
        setLoading(false);
      }
    }
  };

  const HandlerRowInputChange = async (value,type,item) => {     
    if(type===2){
        await handleSelect("BilltoCustomerNo",value,item);
    }
    else if(type===3){
        await handleSelect("InvoiceCustomerCode",value,item);
    }
}
  const [listCustomer, setListCustomer] = useState([]);

  const LoadData = async () => {
    setSalesHeader(itemSelect);
    let p = await AccessData.GetListCustomer(idsql, pwsql, "");
    if (p) {
      setListCustomer(p.value[0]);
    }
  }

  useEffect(() => {

    (async () => {

    })();
  }, [itemSelect?.RowID]);

  return (


    <Modal>
      <Modal.Open
        className="divbutonH bg-orange-300 hover:bg-orange-400"
        title={<RiEdit2Line size={18} color="#fff" title="Chỉnh sửa" />}
        opens="update-report"
        //typeButton="orange"
      ></Modal.Open>
      <Modal.Body
        name="update-report"
        title={"Cập nhật hóa đơn bán hàng #" + itemSelect.No}
        closeBtn
        titleBtn="Cập nhật"
        typeBtn="update"
        handleSubmit={handleSubmit}
        handleClear={handleClear}
        handleLoad={LoadData}
        loadData={true}
      >
        <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">          
          <RowInput valueinput={SalesHeader.BilltoCustomerNo} List={listCustomer} type={0} params={{
            type: 2, kind: 'selectwitem', id: 'RowI2', mode: '', showSearch: true, readOnly:SalesHeader.DocumentType===10?true:false,
            title: 'Mã KH(TT)', require: " (*)", bgstyle1: 'flex flex-row flex-wrap mb-4 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full',
            titlestyle: '', bgstyle3: 'w-3/4 max-[599px]:w-full', borderfull: 'border rounded-md', inputstyle: ''
          }} HandlerChange={HandlerRowInputChange} />
          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full content-center">
              <Label name="Số HĐ VAT:" required />
            </div>
            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
              <Input
                id="ExternalDocumentNo"
                name="ExternalDocumentNo"
                value={SalesHeader.ExternalDocumentNo}
                onChange={handleChange}
                readOnly={SalesHeader.DocumentType===10?true:false}
              />
            </div>
          </InputContainer>
          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full content-center">
              <Label name="Ngày chứng từ:" />
            </div>
            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
              <Input
                id="DocumentDate"
                type="date"
                name="DocumentDate"
                value={moment(SalesHeader.DocumentDate).format("yyyy-MM-DD")}
                onChange={handleChange}
              />
            </div>
          </InputContainer>
          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full content-center">
              <Label name="Ghi chú:" />
            </div>
            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
              <Input
                id="PostingDescription"
                name="PostingDescription"
                value={SalesHeader.PostingDescription}
                onChange={handleChange}
              />
            </div>
          </InputContainer>     
        </div>
      </Modal.Body>
    </Modal>
  );
}

export default Update;