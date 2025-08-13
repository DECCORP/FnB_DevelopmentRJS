import { useState } from 'react';
import AccessData from '../../../../../AccessData/AccessData';
import {  Modal } from '../../../../Common';
import { useLocation } from 'react-router-dom';
//import { getEndOfMonth } from '../../../../Helpers/filterHelpers';
import moment from 'moment';
import { useAppContext } from '../../../../../Context/AppProvider';
import RowInput from '../../../../Views/RowInput/RowInput';
import { RiEdit2Line } from 'react-icons/ri';

function Update({
    listItemPJ,
    GetListDef,
    itemSelect,
    PageF,
    parentRow
}) {
    const { id, pw } = useLocation().state.params.tb[0];    
    const { setLoading, setNotic } = useAppContext();
    //const now = moment(new Date()).format('yyyy-MM-DD');
    const [ibpRowID, setIBPRowID] = useState(0);
    //const [ibpLineNo, setIBPLineNo] = useState(0);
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
    //const [ibpAdditionalp, setIBPAdditionalp] = useState(0);
    const [ibpVISADate, setIBPVISADate] = useState(moment(new Date()).format('yyyy/MM/DD'));
    const [ibpVISAExpirationDate, setIBPVISAExpirationDate] = useState(moment(new Date()).format('yyyy/MM/DD'));
    const [ibpEstimatedQuantity, setIBPEstimatedQuantity] = useState(0);

    const [listUnitItem, setListUnitItem] = useState([]);
    const [listVATPro, setListVATPro] = useState([]);
    const [listVendor, setListVendor] = useState([]);
  

    const handleClear = async () => {
        setIBPItemNo(AccessData.IsDBNULL(itemSelect.ItemNo, ''));
        setIBPProjectNo(AccessData.IsDBNULL(itemSelect.ProjectNo, ''));
        setIBPVendorNo(AccessData.IsDBNULL(itemSelect.VendorNo, ''));
        setIBPDescription(AccessData.IsDBNULL(itemSelect.Description, ''));
        setIBPVISA(AccessData.IsDBNULL(itemSelect.VISA, ''));
        setIBPUnitPrice(AccessData.IsDBNULL(itemSelect.UnitPrice, 0));
        setIBPTotalAmount(AccessData.IsDBNULL(itemSelect.TotalAmount, 0));
        setIBPEstimatedQuantity(AccessData.IsDBNULL(itemSelect.EstimatedQuantity, 0));
        setIBPRemainingQuantity(AccessData.IsDBNULL(itemSelect.RemainingQuantity, 0));
        setIBPUnitofMeasureCode(AccessData.IsDBNULL(itemSelect.UnitofMeasureCode, ''));
        setIBPSalesCurrencyCode(AccessData.IsDBNULL(itemSelect.SalesCurrencyCode, ''));
        setIBPPurchaseCurrencyCode(AccessData.IsDBNULL(itemSelect.PurchaseCurrencyCode, ''));
        setIBPRowID(AccessData.IsDBNULL(itemSelect.RowID, 0));
        setIBPWinningBidPrice(AccessData.IsDBNULL(itemSelect.WinningBidPrice, 0));
        setIBPQuota(AccessData.IsDBNULL(itemSelect.Quota, 0));
        setIBPExportQuality(AccessData.IsDBNULL(itemSelect.ExportQuality, 0));
        setIBPAddadQuantity(AccessData.IsDBNULL(itemSelect.AddadQuantity, 0));
        setIBPVISADate(AccessData.IsDBNULL(itemSelect.VISADate, moment(new Date).format('yyyy-MM-DD')));
        setIBPVISAExpirationDate(AccessData.IsDBNULL(itemSelect.VISAExpirationDate, moment(new Date).format('yyyy-MM-DD')));
        setIBPCurrencyFactor(AccessData.IsDBNULL(itemSelect.CurrencyFactor, 1));
        //setIBPLineNo(AccessData.IsDBNULL(itemSelect.LineNo, 0));
        setIBPQtyperUnitofMeasure(AccessData.IsDBNULL(itemSelect.QtyperUnitofMeasure, 0));
        setIBPVATBusPostingGroup(AccessData.IsDBNULL(itemSelect.VATBusPostingGroup, ''));
        setIBPVATProdPostingGroup(AccessData.IsDBNULL(itemSelect.VATProdPostingGroup, ''));
        setIBPVATAmount(AccessData.IsDBNULL(itemSelect.VATAmount, 0));
        setIBPAmountIncludingVAT(AccessData.IsDBNULL(itemSelect.AmountIncludingVAT, 0));
        setIBPVAT(AccessData.IsDBNULL(itemSelect.VAT, 0));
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
    
    const handleSubmit = async () => {
        setLoading(true);      
        let check = 0;
        let error = '';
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
            let strSQL = `UPDATE [Item By Project] SET 
            [Vendor No_] = N'${AccessData.IsDBNULL(ibpVendorNo,"")}',[Description] = N'${ibpDescription}',[VISA] = N'${ibpVISA}',
            [Unit of Measure Code] = N'${ibpUnitofMeasureCode}',[Sales Currency Code] = N'${ibpSalesCurrencyCode}',[Purchase Currency Code] = N'${ibpPurchaseCurrencyCode}',
            [VISA Date] = '${ibpVISADate}',[VISA Expiration Date] = '${ibpVISAExpirationDate}',[VAT Bus_ Posting Group] = N'${ibpVATBusPostingGroup}',
            [VAT Prod_ Posting Group] = N'${ibpVATProdPostingGroup}',[VAT]=${parseFloat(ibpVAT)},
            [Unit Price]=${parseFloat(ibpUnitPrice)},[Total Amount]=${parseFloat(ibpTotalAmount)},[Remaining Quantity]=${parseFloat(ibpRemainingQuantity)},[Currency Factor]=${parseFloat(ibpCurrencyFactor)},    
            [Winning Bid Price]=${parseFloat(ibpWinningBidPrice)},[Quota]=${parseFloat(ibpQuota)},[Export Quality]=${parseFloat(ibpExportQuality)},[Addad Quantity]=${parseFloat(ibpAddadQuantity)},   
            [Qty_ per Unit of Measure]=${parseFloat(ibpQtyperUnitofMeasure)},     
            [VAT Amount]=${parseFloat(ibpVATAmount)},[Amount Including VAT]=${parseFloat(ibpAmountIncludingVAT)},[Estimated Quantity]=${parseFloat(ibpEstimatedQuantity)}           
            WHERE [RowID] = ${parseInt(ibpRowID)}  
            UPDATE [Customer Item By Project] SET [Winning Bid Price]=${parseFloat(ibpWinningBidPrice)},[VAT]=${parseFloat(ibpVAT)} 
            ,[Vendor No_]=N'${ibpVendorNo}',[VISA]=N'${ibpVISA}',[Unit of Measure Code]=N'${ibpUnitofMeasureCode}',[Sales Currency Code]=N'${ibpSalesCurrencyCode}'            
            ,[Purchase Currency Code]=N'${ibpPurchaseCurrencyCode}',[VISA Date]='${ibpVISADate}',[VISA Expiration Date]='${ibpVISAExpirationDate}',[VAT Bus_ Posting Group]=N'${ibpVATBusPostingGroup}'   
            ,[VAT Prod_ Posting Group]=N'${ibpVATProdPostingGroup}'
            ,[Unit Price]=${parseFloat(ibpUnitPrice)}
            ,[Amount Including VAT]=((([Quota]+[Addad Quantity])*[Winning Bid Price]*([Currency Factor]))+(([Quota]+[Addad Quantity])*[Winning Bid Price]*([Currency Factor])*(${(parseFloat(ibpVAT)/100)})))
            ,[VAT Amount]=(([Quota]+[Addad Quantity])*[Winning Bid Price]*([Currency Factor])*(${(parseFloat(ibpVAT)/100)}))
            ,[Total Amount]=(([Quota]+[Addad Quantity])*[Winning Bid Price])
            WHERE [Project No_] = N'${ibpProjectNo}' AND [Quota] > 0 AND [Item No_]= N'${ibpItemNo}';    
            UPDATE [Customer Item By Project] SET [Winning Bid Price]=${parseFloat(ibpWinningBidPrice)},[Unit Price]=${parseFloat(ibpUnitPrice)},[VAT]=${parseFloat(ibpVAT)}
            ,[Vendor No_]=N'${ibpVendorNo}',[VISA]=N'${ibpVISA}',[Unit of Measure Code]=N'${ibpUnitofMeasureCode}',[Sales Currency Code]=N'${ibpSalesCurrencyCode}'            
            ,[Purchase Currency Code]=N'${ibpPurchaseCurrencyCode}',[VISA Date]='${ibpVISADate}',[VISA Expiration Date]='${ibpVISAExpirationDate}',[VAT Bus_ Posting Group]=N'${ibpVATBusPostingGroup}'   
            ,[VAT Prod_ Posting Group]=N'${ibpVATProdPostingGroup}'
            WHERE [Project No_] = N'${ibpProjectNo}' AND 1 > [Quota] AND [Item No_]= N'${ibpItemNo}';`; 
            let pC = await AccessData.SetDatabase(id, pw, strSQL);

            if (pC.value[0].toString() === 'success') {
                await GetListDef(PageF,ibpProjectNo);
                setNotic({
                    result: 'success',
                    message: `Bạn đã cập nhật thành công!!!`,
                });
                setLoading(false);
                return { status: 'success' };
            } else {
                setNotic({
                    result: 'error',
                    message: `Lỗi không thể cập nhật??? ${pC.value[0].toString()} ${strSQL}`,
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
        // let strcolineI = "[Item No_],[Project No_],[Vendor No_],[VISA],[Unit Price],[Unit of Measure Code],[Total Amount],[Currency Factor],";
        // strcolineI += "[Remaining Quantity],[Sales Currency Code],[Purchase Currency Code],[Winning Bid Price],[Quota],[Responsibility Center],[Source Code],";
        // strcolineI += "[Export Quality],[Addad Quantity],[Additional %],[VISA Date],[VISA Expiration Date],[Qty_ per Unit of Measure],[VAT],[Customer No_],";
        // strcolineI += "[VAT Bus_ Posting Group],[VAT Prod_ Posting Group],[VAT Amount],[Amount Including VAT],[Estimated Quantity],[Line No_],[Bid],[Status]";
        // let I = await AccessData.GetListColumnTableDatabase(id, pw, "Customer Item By Project", strcolineI);
        // setCIBPColumn(I);

        // strcolineI = "[Item No_],[Project No_],[Vendor No_],[Description],[VISA],[Unit Price],[Unit of Measure Code],[Total Amount],[Currency Factor],";
        // strcolineI += "[Remaining Quantity],[Sales Currency Code],[Purchase Currency Code],[Winning Bid Price],[Quota],[Responsibility Center],[Source Code],";
        // strcolineI += "[Export Quality],[Addad Quantity],[Additional %],[VISA Date],[VISA Expiration Date],[Qty_ per Unit of Measure],[VAT],";
        // strcolineI += "[VAT Bus_ Posting Group],[VAT Prod_ Posting Group],[VAT Amount],[Amount Including VAT],[Estimated Quantity],[Line No_],[Status]";
        // I = await AccessData.GetListColumnTableDatabase(id, pw, "Item By Project", strcolineI);
        // setIBPColumn(I);
        h = null;
        h = await AccessData.GetListVendor(id, pw, "");
        if (h) {
            setListVendor(h.value[0]);
        }
        await handleClear();
    }

    return (
        <>
            <Modal>
                <Modal.Open
                    className="divbutonH bg-orange-300 hover:bg-orange-400"
                    title={<RiEdit2Line size={18} color="#fff" title="Chỉnh sửa hàng hóa" />}
                    opens="edit"
                ></Modal.Open>
                <Modal.Body
                    name="edit"
                    title="Chỉnh sửa hàng hóa dự án"
                    //closeBtn
                    titleBtn="Chỉnh sửa"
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
                            }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={ibpVATAmount} List={null} type={0} params={{
                                readOnly: true, allowClear: false, type: 7, kind: 'decimal', mode: '', showSearch: true,
                                title: 'Tiền thuế VAT', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={ibpAmountIncludingVAT} List={null} type={0} params={{
                                readOnly: true, allowClear: false, type: 8, kind: 'decimal', mode: '', showSearch: true,
                                title: 'Thanh toán', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: '', inputstyle: 'appearance-none w-full py-1 px-1 font-bold outline-0 border-[#d6d6d6] border-b focus:border-[#8ad3fb] focus:border-[2px] text-right border rounded-md bg2Light2'
                            }} HandlerChange={HandlerRowInputChange} /></div>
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

export default Update;
