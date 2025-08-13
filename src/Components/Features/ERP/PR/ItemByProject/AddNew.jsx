import { useState } from 'react';
import AccessData from '../../../../../AccessData/AccessData';
import {  Modal } from '../../../../Common';
import { useLocation } from 'react-router-dom';
//import { getEndOfMonth } from '../../../../Helpers/filterHelpers';
import moment from 'moment';
import { useAppContext } from '../../../../../Context/AppProvider';
import { FaPlus } from 'react-icons/fa';
import RowInput from '../../../../Views/RowInput/RowInput';

function AddNew({
    listItemPJ,
    GetListDef,
    PageF,
    parentRow
}) {
    const { id, pw,UserID } = useLocation().state.params.tb[0];    
    const { setLoading, setNotic } = useAppContext();
    const now = moment(new Date()).format('yyyy-MM-DD');
    const [ibpMaxLno, setIBPMaxLno] = useState(0);
    //const [ibpRowID, setIBPRowID] = useState(0);
    const [ibpItemNo, setIBPItemNo] = useState('');
    const [ibpProjectNo, setIBPProjectNo] = useState(AccessData.IsDBNULL(parentRow.No, ''));
    const [ibpDescription, setIBPDescription] = useState('');
    const [ibpVISA, setIBPVISA] = useState('');
    const [ibpUnitPrice, setIBPUnitPrice] = useState('');
    const [ibpVendorNo, setIBPVendorNo] = useState('');
    const [ibpUnitofMeasureCode, setIBPUnitofMeasureCode] = useState('');
    const [ibpCurrencyFactor, setIBPCurrencyFactor] = useState(1);
    const [ibpWinningBidPrice, setIBPWinningBidPrice] = useState(0);
    const [ibpQuota, setIBPQuota] = useState(0);
    const [ibpExportQuality, setIBPExportQuality] = useState(0);
    const [ibpAddadQuantity, setIBPAddadQuantity] = useState(0);
    const [ibpQtyperUnitofMeasure, setIBPQtyperUnitofMeasure] = useState(0);
    const [ibpVATProdPostingGroup, setIBPVATProdPostingGroup] = useState('');
    const [ibpVATAmount, setIBPVATAmount] = useState(0);
    const [ibpAmountIncludingVAT, setIBPAmountIncludingVAT] = useState(0);
    const [ibpVAT, setIBPVAT] = useState(0);
    const [ibpTotalAmount, setIBPTotalAmount] = useState(0);
    const [ibpVATBusPostingGroup, setIBPVATBusPostingGroup] = useState('');
    const [ibpSalesCurrencyCode, setIBPSalesCurrencyCode] = useState('VND');
    const [ibpRemainingQuantity, setIBPRemainingQuantity] = useState(0);
    const [ibpPurchaseCurrencyCode, setIBPPurchaseCurrencyCode] = useState('VND');
    const [ibpAdditionalp, setIBPAdditionalp] = useState(0);
    const [ibpVISADate, setIBPVISADate] = useState(moment(new Date()).format('yyyy/MM/DD'));
    const [ibpVISAExpirationDate, setIBPVISAExpirationDate] = useState(moment(new Date()).format('yyyy/MM/DD'));
    const [ibpEstimatedQuantity, setIBPEstimatedQuantity] = useState(0);

    const [listUnitItem, setListUnitItem] = useState([]);
    const [listVATPro, setListVATPro] = useState([]);
    const [listVendor, setListVendor] = useState([]);
  

    const handleClear = () => {
        setIBPMaxLno(0);
        //setIBPRowID(0);
        setIBPItemNo('');
        setIBPProjectNo(AccessData.IsDBNULL(parentRow.No, ''));
        setIBPDescription('');
        setIBPVISA('');
        setIBPUnitPrice('');
        setIBPVendorNo('');
        setIBPUnitofMeasureCode('');
        setIBPCurrencyFactor(1);
        setIBPWinningBidPrice(0);
        setIBPQuota(0);
        setIBPExportQuality(0);
        setIBPAddadQuantity(0);
        setIBPQtyperUnitofMeasure(0);
        setIBPVATProdPostingGroup('');
        setIBPVATBusPostingGroup('NOIDIA');
        setIBPVATAmount(0);
        setIBPAmountIncludingVAT(0);
        setIBPVAT(0);
        setIBPTotalAmount(0);
    };
    

    const HandlerRowInputChange = async (value, type, item) => {
        if (type === 1) {
            if (item) {
                let ex = 0;
                if (listItemPJ) {
                    for (let i = 0; i < listItemPJ.length; i++) {
                        if (value === listItemPJ[i].ItemNo) {
                            ex = 1;
                            break;
                        }
                    }
                }
                if (ex > 0) {
                    setNotic({
                        result: 'error',
                        message: 'Hàng hóa ' + value + ' đã tồn tại trên hồ sơ !!!\r\n',
                    });
                    setLoading(false);
                    return;
                } else {
                    if (item) {
                        let a = item.item;
                        if (!a) {
                            setIBPItemNo("");
                            setNotic({
                                result: 'error',
                                message: 'Lỗi không tìm thấy thông tin hàng hóa ' + value + '!!!\r\n',
                            });
                            setLoading(false);
                            return;
                        }
                        else {
                            setIBPItemNo(value);
                            let itemNo = AccessData.IsDBNULL(a.No, '');
                            setIBPItemNo(itemNo);
                            // setIBPVendorNo(AccessData.IsDBNULL(a.VendorNo, ''));
                            setIBPVISA(AccessData.IsDBNULL(a.VisaIssuedNo, ''));
                            setIBPUnitPrice(AccessData.IsDBNULL(a.UnitCost, 0));
                            let SUOM = AccessData.IsDBNULL(a.SalesUnitofMeasure, '');
                            setIBPUnitofMeasureCode(SUOM);
                            let qty = AccessData.IsDBNULL(a.SalesQtyper, 0);
                            setIBPQtyperUnitofMeasure(qty);
                            setIBPVATProdPostingGroup(AccessData.IsDBNULL(a.VATProdPostingGroup, ''));
                            setIBPVAT(AccessData.IsDBNULL(a.VATPer, 0));
                            setIBPUnitofMeasureCode(AccessData.IsDBNULL(a.SalesUnitofMeasure, ''));
                            setIBPQuota(0);
                            setIBPEstimatedQuantity(0);
                            setIBPRemainingQuantity(0);
                            setIBPTotalAmount(0);
                            setIBPVATAmount(0);
                            setIBPAmountIncludingVAT(0);
                            //let p = 0;
                            let optwi = " AND i. [Item No_] = N'" + itemNo + "' ";
                            let h = await AccessData.GetListListUnitItem(id, pw, optwi);
                            if (h) {
                                setListUnitItem(h.value[0]);
                            }
                            optwi = " AND [VAT Bus_ Posting Group] = N'" + ibpVATBusPostingGroup + "' ";
                            h = null;
                            h = await AccessData.GetListVATPro(id, pw, optwi);
                            if (h) {
                                setListVATPro(h.value[0]);
                            }                            
                            setIBPWinningBidPrice(0);
                        }
                    }                    
                }
            }
        }
        else if (type === 2) {
            if (item) {
                let qty = 0;
                let p = parseFloat(ibpWinningBidPrice);
                let error = "";
                let check = 0;
                if (value !== ibpUnitofMeasureCode) {
                    if (listUnitItem && listUnitItem.length > 0) {
                        let r = ([]);
                        for (let i = 0; i < listUnitItem.length; i++) {
                            if (listUnitItem[i].value === value) {
                                r = listUnitItem[i].item;
                                break;
                            }
                        }
                        if (r) {
                            qty = parseFloat(AccessData.IsDBNULL(r.Qtyper, 0));
                        }
                    }
                    if (qty <= 0) {
                        check = 1;
                        error += "Chưa cài đặt hệ số quy đổi cho đơn vị tính " + value + " !!!\r\n";
                        qty = 1;
                    }
                    setIBPUnitofMeasureCode(value);
                    setIBPQtyperUnitofMeasure(qty);                    
                } else {
                    setIBPUnitofMeasureCode(value);
                }
                if (check > 0) {
                    setNotic({
                        result: 'error',
                        message: error,
                    });
                    setLoading(false);
                    return;
                }
                //setIBPWinningBidPrice(parseFloat(p));
                let eq = ibpQuota + ibpAddadQuantity;
                let ttAmt = eq * p;
                setIBPTotalAmount(ttAmt);
                let VAmt = ttAmt * (ibpVAT / 100) * parseFloat(ibpCurrencyFactor);
                setIBPVATAmount(VAmt);
                let VBAmt = Math.round(ttAmt + VAmt);
                setIBPAmountIncludingVAT(VBAmt);
            }
        }
        else if (type === 3) {
            let v = parseFloat(value);
            if (!v || v <= 0) {
                v = 0;
            }
            setIBPQuota(v);
            let eq = v + parseInt(ibpAddadQuantity);
            setIBPRemainingQuantity(eq);//Còn lại
            setIBPEstimatedQuantity(eq - parseInt(ibpExportQuality));//Dự xuất -> ibpExportQuality: đã xuất
            let ttAmt = eq * ibpWinningBidPrice;
            setIBPTotalAmount(ttAmt);
            let VAmt = ttAmt * (ibpVAT / 100) * parseFloat(ibpCurrencyFactor);
            setIBPVATAmount(VAmt);
            let VBAmt = Math.round(ttAmt + VAmt);
            setIBPAmountIncludingVAT(VBAmt);
        }
        else if (type === 4) {
            let v = parseFloat(value);
            if (!v || v <= 0) {
                v = 0;
            }
             setIBPWinningBidPrice(parseFloat(v));
            let eq = parseFloat(ibpQuota) + parseFloat(ibpAddadQuantity);
            let ttAmt = eq * v;
            setIBPTotalAmount(ttAmt);
            let VAmt = ttAmt * (parseFloat(ibpVAT) / 100) * parseFloat(ibpCurrencyFactor);
            setIBPVATAmount(VAmt);
            let VBAmt = Math.round(ttAmt + VAmt);
            setIBPAmountIncludingVAT(VBAmt);
        }
        else if (type === 5) {
            if(item){
                setIBPVATProdPostingGroup(value);
                let vatp = 0;
                let t = item.item;
                vatp = parseFloat(t?.VAT);
                setIBPVAT(vatp);
                if (vatp > 0) {
                    let ttAmt = ibpTotalAmount;
                    let VAmt = ttAmt * (vatp / 100) * parseFloat(ibpCurrencyFactor);
                    setIBPVATAmount(VAmt);
                    let VBAmt = Math.round(ttAmt + VAmt);
                    setIBPAmountIncludingVAT(VBAmt);
                }
            }        
        }
        else if (type === 9) {
            setIBPDescription(AccessData.IsDBNULL(value,""));
        }
        else if (type === 10) {
            setIBPVendorNo(AccessData.IsDBNULL(value,""));
        }
    }
    
    const [IBPColumn, setIBPColumn] = useState([]);
    //const [CIBPColumn, setCIBPColumn] = useState([]);
    const handleSubmit = async () => {
        setLoading(true);
        //validate               
        let check = 0;
        let error = '';
        let MLN = ibpMaxLno + 1;
        setIBPMaxLno(MLN);
        if (ibpProjectNo.toString().length < 1 || ibpProjectNo.toString() === "") {
            check = 1;
            error += 'Bạn chưa chọn hồ sơ thầu cần thêm hàng hóa!!!\r\n';
        }
        if (ibpItemNo.length < 1 || ibpItemNo === '') {
            error += "Chưa chọn hàng hóa cần thêm vào!!!\r\n";
            check = 1;
        }
        if (ibpQuota <= 0) {
            error += "Chưa nhập số lượng của hàng hóa cần thêm vào!!!\r\n";
            check = 1;
        }
        if (ibpWinningBidPrice < 0) {
            error += "Chưa nhập giá trúng thầu của hàng hóa!!!\r\n";
            check = 1;
        }
        if (ibpVATBusPostingGroup.length < 1 || ibpVATBusPostingGroup === '') {
            error += "Chưa chọn loại VAT cho hàng hóa cần thêm vào!!!\r\n";
            check = 1;
        }
        if (ibpVATProdPostingGroup.length < 1 || ibpVATProdPostingGroup === '') {
            error += "Chưa chọn nhóm VAT cho hàng hóa cần thêm vào!!!\r\n";
            check = 1;
        }
        if (ibpUnitofMeasureCode.length < 1 || ibpUnitofMeasureCode === "" || ibpQtyperUnitofMeasure <= 0) {
            error += "Chưa chọn đơn vị tính cho hàng hóa cần thêm vào!!!\r\n";
            check = 1;
        }
        if (ibpSalesCurrencyCode.length < 1 || ibpSalesCurrencyCode === "") {
            error += "Chưa chọn tiền tệ cho hàng hóa cần thêm vào!!!\r\n";
            check = 1;
        }
        if (ibpCurrencyFactor < 1) {
            error += "Chưa nhập tỷ giá cho hàng hóa cần thêm vào!!!\r\n";
            check = 1;
        }
        if (ibpDescription.length > 150) {
            error += "Ghi chú đã vượt quá 150 ký tự cho phép!!!\r\n";
            check = 1;
        }
        if (check > 0) {
            setNotic({
                result: 'error',
                message: error,
            });
            setLoading(false);
            return;
        } else {
            let sql = IBPColumn.value[0];
            sql = sql.replaceAll("_0Project No_0_", ibpProjectNo);
            sql = sql.replaceAll("_0Item No_0_", ibpItemNo);
            sql = sql.replaceAll("_0Vendor No_0_", ibpVendorNo);
            sql = sql.replaceAll("_0Description0_", ibpDescription);
            sql = sql.replaceAll("_0VISA0_", ibpVISA);
            sql = sql.replaceAll("_0Unit Price0_", ibpUnitPrice);
            sql = sql.replaceAll("_0Unit of Measure Code0_", ibpUnitofMeasureCode);
            sql = sql.replaceAll("_0Total Amount0_", ibpTotalAmount);
            sql = sql.replaceAll("_0Remaining Quantity0_", ibpRemainingQuantity);
            sql = sql.replaceAll("_0Sales Currency Code0_", ibpSalesCurrencyCode);
            sql = sql.replaceAll("_0Purchase Currency Code0_", ibpPurchaseCurrencyCode);
            sql = sql.replaceAll("_0Currency Factor0_", ibpCurrencyFactor);
            sql = sql.replaceAll("_0Winning Bid Price0_", ibpWinningBidPrice);
            sql = sql.replaceAll("_0Quota0_", ibpQuota);
            sql = sql.replaceAll("_0VAT0_", ibpVAT);
            sql = sql.replaceAll("_0Export Quality0_", ibpExportQuality);
            sql = sql.replaceAll("_0Addad Quantity0_", ibpAddadQuantity);
            sql = sql.replaceAll("_0Additional %0_", ibpAdditionalp);
            sql = sql.replaceAll("_0VISA Date0_", ibpVISADate);
            sql = sql.replaceAll("_0VISA Expiration Date0_", ibpVISAExpirationDate);
            sql = sql.replaceAll("_0Qty_ per Unit of Measure0_", ibpQtyperUnitofMeasure);
            sql = sql.replaceAll("_0VAT Bus_ Posting Group0_", ibpVATBusPostingGroup);
            sql = sql.replaceAll("_0VAT Prod_ Posting Group0_", ibpVATProdPostingGroup);
            sql = sql.replaceAll("_0VAT Amount0_", ibpVATAmount);
            sql = sql.replaceAll("_0Amount Including VAT0_", ibpAmountIncludingVAT);
            sql = sql.replaceAll("_0Estimated Quantity0_", ibpEstimatedQuantity);
            sql = sql.replaceAll("_0Line No_0_", MLN);
            sql = sql.replaceAll("_0Responsibility Center0_", parentRow.ResponsibilityCenter);
            sql = sql.replaceAll("_0Source Code0_", parentRow.SourceCode);
            sql = sql.replaceAll("_0Status0_", parentRow.Status);
            sql += ";";
            //Insert Áp thầu
            // await GetListCPJ(ibpProjectNo);
            // if (listCPJ && listCPJ.length > 0) {
            //     for (let i = 0; i < listCPJ.length; i++) {
            //         let cno = "";
            //         cno = AccessData.IsDBNULL(listCPJ[i].cBilltoCustomerNo);
            //         let join = parseInt(listCPJ[i].cJoin);
            //         let sql2 = CIBPColumn.value[0];
            //         if (sql2.toString().length > 0 && join === 1) {
            //             sql2 = sql2.replaceAll("_0Project No_0_", ibpProjectNo);
            //             sql2 = sql2.replaceAll("_0Item No_0_", ibpItemNo);
            //             sql2 = sql2.replaceAll("_0Vendor No_0_", ibpVendorNo);
            //             sql2 = sql2.replaceAll("_0Description0_", ibpDescription);
            //             sql2 = sql2.replaceAll("_0VISA0_", ibpVISA);
            //             sql2 = sql2.replaceAll("_0Unit Price0_", ibpUnitPrice);
            //             sql2 = sql2.replaceAll("_0Unit of Measure Code0_", ibpUnitofMeasureCode);
            //             sql2 = sql2.replaceAll("_0Total Amount0_", "0");
            //             sql2 = sql2.replaceAll("_0Remaining Quantity0_", "0");
            //             sql2 = sql2.replaceAll("_0Sales Currency Code0_", ibpSalesCurrencyCode);
            //             sql2 = sql2.replaceAll("_0Purchase Currency Code0_", ibpPurchaseCurrencyCode);
            //             sql2 = sql2.replaceAll("_0Currency Factor0_", ibpCurrencyFactor);
            //             sql2 = sql2.replaceAll("_0Winning Bid Price0_", ibpWinningBidPrice);
            //             sql2 = sql2.replaceAll("_0Quota0_", "0");
            //             sql2 = sql2.replaceAll("_0VAT0_", ibpVAT);
            //             sql2 = sql2.replaceAll("_0Export Quality0_", "0");
            //             sql2 = sql2.replaceAll("_0Addad Quantity0_", "0");
            //             sql2 = sql2.replaceAll("_0Additional %0_", "0");
            //             sql2 = sql2.replaceAll("_0VISA Date0_", ibpVISADate);
            //             sql2 = sql2.replaceAll("_0VISA Expiration Date0_", ibpVISAExpirationDate);
            //             sql2 = sql2.replaceAll("_0Qty_ per Unit of Measure0_", ibpQtyperUnitofMeasure);
            //             sql2 = sql2.replaceAll("_0VAT Bus_ Posting Group0_", ibpVATBusPostingGroup);
            //             sql2 = sql2.replaceAll("_0VAT Prod_ Posting Group0_", ibpVATProdPostingGroup);
            //             sql2 = sql2.replaceAll("_0VAT Amount0_", "0");
            //             sql2 = sql2.replaceAll("_0Amount Including VAT0_", "0");
            //             sql2 = sql2.replaceAll("_0Estimated Quantity0_", "0");
            //             sql2 = sql2.replaceAll("_0Line No_0_", MLN);
            //             sql2 = sql2.replaceAll("_0Responsibility Center0_", parentRow.ResponsibilityCenter);
            //             sql2 = sql2.replaceAll("_0Source Code0_", parentRow.SourceCode);
            //             sql2 = sql2.replaceAll("_0Customer No_0_", cno);
            //             sql2 = sql2.replaceAll("_0Bid0_", join);
            //             sql2 = sql2.replaceAll("_0Status0_", parentRow.Status);
            //             sql += sql2 + ";";
            //         }
            //     }
            // }

            let pC = await AccessData.SetDatabase(id, pw, sql);

            if (pC.value[0].toString() === 'success') {
                await GetListDef(PageF,ibpProjectNo);
                // setNotic({
                //     result: 'success',
                //     message: `Bạn đã thêm thành công!!!`,
                // });
                //await ReloadDataSelected(prono);
                handleClear();
                setLoading(false);
                //return { status: 'success' };
            } else {
                setNotic({
                    result: 'error',
                    message: `Lỗi không thể thêm mới??? ${pC.value[0].toString()} ${sql}`,
                });
                setLoading(false);
            }
        }
    };
    
    const [listItemSelect, setListItemSelect] = useState([]);
    const LoadData = async () => {
        let optwi = " AND v.[VAT Bus_ Posting Group] IN (SELECT TOP 1 [VAT Bus_ Posting Group] FROM [Customer] WHERE [No_]=N'" + parentRow.BilltoCustomerNo + "') ";
        let h = await AccessData.GetListItem(id, pw, optwi);
        if (h) {
            setListItemSelect(h.value[0]);
        }

        let strcolineI = "[Item No_],[Project No_],[Vendor No_],[Description],[VISA],[Unit Price],[Unit of Measure Code],[Total Amount],[Currency Factor],";
        strcolineI += "[Remaining Quantity],[Sales Currency Code],[Purchase Currency Code],[Winning Bid Price],[Quota],[Responsibility Center],[Source Code],";
        strcolineI += "[Export Quality],[Addad Quantity],[Additional %],[VISA Date],[VISA Expiration Date],[Qty_ per Unit of Measure],[VAT],";
        strcolineI += "[VAT Bus_ Posting Group],[VAT Prod_ Posting Group],[VAT Amount],[Amount Including VAT],[Estimated Quantity],[Line No_],[Status]";
        let I = await AccessData.GetListColumnTableDatabase(id, pw, "Item By Project", strcolineI);
        setIBPColumn(I);

        // strcolineI = "[Item No_],[Project No_],[Vendor No_],[VISA],[Unit Price],[Unit of Measure Code],[Total Amount],[Currency Factor],";
        // strcolineI += "[Remaining Quantity],[Sales Currency Code],[Purchase Currency Code],[Winning Bid Price],[Quota],[Responsibility Center],[Source Code],";
        // strcolineI += "[Export Quality],[Addad Quantity],[Additional %],[VISA Date],[VISA Expiration Date],[Qty_ per Unit of Measure],[VAT],[Customer No_],";
        // strcolineI += "[VAT Bus_ Posting Group],[VAT Prod_ Posting Group],[VAT Amount],[Amount Including VAT],[Estimated Quantity],[Line No_],[Bid],[Status]";
        // I = await AccessData.GetListColumnTableDatabase(id, pw, "Customer Item By Project", strcolineI);
        // setCIBPColumn(I);

        h = null;
        h = await AccessData.GetListVendor(id, pw, "");
        if (h) {
            setListVendor(h.value[0]);
        }
    }

    return (
        <>
            <Modal>
                <Modal.Open
                    className="divbutonH bg-[#02c41c] hover:bg-green-600"
                    title={<FaPlus size={18} color="#fff" title="Thêm hàng hóa dự án" />}
                    opens="add-sales-order-header-001"
                ></Modal.Open>
                <Modal.Body
                    name="add-sales-order-header-001"
                    title="Thêm hàng hóa dự án"
                    //closeBtn
                    titleBtn="Thêm mới"
                    typeBtn="success"
                    handleSubmit={handleSubmit}
                    handleClear={handleClear}
                    handleLoad={LoadData}
                    loadData={true}
                >
                    <div className="flex flex-row flex-wrap items-center justify-start w-[800px] max-[799px]:w-full px-1">
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={ibpItemNo} List={listItemSelect} type={0} params={{
                                readOnly: false, allowClear: false, type: 1, kind: 'selectwitem', mode: '', showSearch: true,
                                title: 'Hàng hóa', require: " (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: '', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={ibpUnitofMeasureCode} List={listUnitItem} type={0} params={{
                                readOnly: false, allowClear: false, type: 2, kind: 'selectwitem', mode: '', showSearch: true,
                                title: 'ĐVT', require: " (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: '', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={ibpQuota} List={null} type={0} params={{
                                readOnly: false, allowClear: false, type: 3, kind: 'decimal', mode: '', showSearch: true,
                                title: 'Số lượng', require: " (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: '', inputstyle: 'appearance-none w-full py-1 px-1 font-bold outline-0 border-[#d6d6d6] border-b focus:border-[#8ad3fb] focus:border-[2px] text-right border rounded-md'
                            }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={ibpWinningBidPrice} List={null} type={0} params={{
                                readOnly: false, allowClear: false, type: 4, kind: 'decimal', mode: '', showSearch: true,
                                title: 'Giá trúng thầu', require: " (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: '', inputstyle: 'appearance-none w-full py-1 px-1 font-bold outline-0 border-[#d6d6d6] border-b focus:border-[#8ad3fb] focus:border-[2px] text-right border rounded-md'
                            }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={ibpVATProdPostingGroup} List={listVATPro} type={0} params={{
                                readOnly: false, allowClear: false, type: 5, kind: 'selectwitem', mode: '', showSearch: true,
                                title: 'Loại thuế VAT', require: " (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: '', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={ibpVAT} List={null} type={0} params={{
                                readOnly: true, allowClear: false, type: 6, kind: 'decimal', mode: '', showSearch: true,
                                title: 'Thuế VAT(%)', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''
                            }} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={ibpVATAmount} List={null} type={0} params={{
                                readOnly: true, allowClear: false, type: 7, kind: 'decimal', mode: '', showSearch: true,
                                title: 'Tiền thuế VAT', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''
                            }} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={ibpAmountIncludingVAT} List={null} type={0} params={{
                                readOnly: true, allowClear: false, type: 8, kind: 'decimal', mode: '', showSearch: true,
                                title: 'Thanh toán', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: '', inputstyle: 'appearance-none w-full py-1 px-1 font-bold outline-0 border-[#d6d6d6] border-b focus:border-[#8ad3fb] focus:border-[2px] text-right border rounded-md bg2Light2'
                            }} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={ibpDescription} List={null} type={0} params={{
                                readOnly: false, allowClear: false, type: 9, kind: 'textarea', mode: '', showSearch: true,
                                title: 'Ghi chú', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={ibpVendorNo} List={listVendor} type={0} params={{
                                readOnly: false, allowClear: false, type: 10, kind: 'selectwitem', mode: '', showSearch: true,
                                title: 'Nhà cung cấp', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: '', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} /></div>
                    </div>
                </Modal.Body>
            </Modal>
        </>
    );
}

export default AddNew;
