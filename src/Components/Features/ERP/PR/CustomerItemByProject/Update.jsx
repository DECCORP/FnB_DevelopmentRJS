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
    listDef,
    GetListDef,
    PageF,
    header,
    parentRow,
    itemSelect
}) {
    const { id, pw } = useLocation().state.params.tb[0];    
    const { setLoading, setNotic } = useAppContext();
    //const now = moment(new Date()).format('yyyy-MM-DD');
    const [cibpRowID, setCIBPRowID] = useState(0);
    const [cibpItemNo, setCIBPItemNo] = useState('');
    const [cibpProjectNo, setCIBPProjectNo] = useState('');
    const [cibpVendorNo, setCIBPVendorNo] = useState('');
    const [cibpDescription, setCIBPDescription] = useState('');
    // const [cibpVISA, setCIBPVISA] = useState('');
    // const [cibpUnitPrice, setCIBPUnitPrice] = useState('');
    const [cibpUnitofMeasureCode, setCIBPUnitofMeasureCode] = useState('');
    const [cibpRemainingQuantity, setCIBPRemainingQuantity] = useState(0);
    // const [cibpSalesCurrencyCode, setCIBPSalesCurrencyCode] = useState('');
    // const [cibpPurchaseCurrencyCode, setCIBPPurchaseCurrencyCode] = useState('');
    const [cibpCurrencyFactor, setCIBPCurrencyFactor] = useState(1);
    const [cibpWinningBidPrice, setCIBPWinningBidPrice] = useState(0);
    const [cibpQuota, setCIBPQuota] = useState(0);
    const [cibpExportQuality, setCIBPExportQuality] = useState(0);
    const [cibpAddadQuantity, setCIBPAddadQuantity] = useState(0);
    // const [cibpVISADate, setCIBPVISADate] = useState(moment(new Date()).format('DD/MM/yyyy'));
    // const [cibpVISAExpirationDate, setCIBPVISAExpirationDate] = useState(moment(new Date()).format('DD/MM/yyyy'));
    // const [cibpQtyperUnitofMeasure, setCIBPQtyperUnitofMeasure] = useState(0);
    // const [cibpVATBusPostingGroup, setCIBPVATBusPostingGroup] = useState('');
    const [cibpVATProdPostingGroup, setCIBPVATProdPostingGroup] = useState('');
    const [cibpVATAmount, setCIBPVATAmount] = useState(0);
    const [cibpAmountIncludingVAT, setCIBPAmountIncludingVAT] = useState(0);
    const [cibpEstimatedQuantity, setCIBPEstimatedQuantity] = useState(0);
    const [cibpVAT, setCIBPVAT] = useState(0);
    //const [cibpLineNo, setCIBPLineNo] = useState(0);
    const [cibpTotalAmount, setCIBPTotalAmount] = useState(0);
  

    const handleClear = async () => {
        setCIBPItemNo(AccessData.IsDBNULL(itemSelect.ciItemNo, ''));
        setCIBPProjectNo(AccessData.IsDBNULL(itemSelect.ciProjectNo, ''));
        setCIBPVendorNo(AccessData.IsDBNULL(itemSelect.ciVendorNo, ''));
        setCIBPDescription(AccessData.IsDBNULL(itemSelect.ciDescription, ''));
        // setCIBPVISA(AccessData.IsDBNULL(itemSelect.ciVISA, ''));
        // setCIBPUnitPrice(AccessData.IsDBNULL(itemSelect.ciUnitPrice, 0));
        setCIBPTotalAmount(AccessData.IsDBNULL(itemSelect.ciTotalAmount, 0));
        setCIBPEstimatedQuantity(AccessData.IsDBNULL(itemSelect.ciEstimatedQuantity, 0));
        setCIBPRemainingQuantity(AccessData.IsDBNULL(itemSelect.ciRemainingQuantity, 0));
        setCIBPUnitofMeasureCode(AccessData.IsDBNULL(itemSelect.ciUnitofMeasureCode, ''));
        // setCIBPSalesCurrencyCode(AccessData.IsDBNULL(itemSelect.ciSalesCurrencyCode, ''));
        // setCIBPPurchaseCurrencyCode(AccessData.IsDBNULL(itemSelect.ciPurchaseCurrencyCode, ''));
        setCIBPRowID(AccessData.IsDBNULL(itemSelect.RowID, 0));
        setCIBPWinningBidPrice(AccessData.IsDBNULL(itemSelect.ciWinningBidPrice, 0));
        setCIBPQuota(AccessData.IsDBNULL(itemSelect.ciQuota, 0));
        setCIBPExportQuality(AccessData.IsDBNULL(itemSelect.ciExportQuality, 0));
        setCIBPAddadQuantity(AccessData.IsDBNULL(itemSelect.ciAddadQuantity, 0));
        // setCIBPVISADate(AccessData.IsDBNULL(itemSelect.ciVISADate, moment(new Date).format('yyyy-MM-DD')));
        // setCIBPVISAExpirationDate(AccessData.IsDBNULL(itemSelect.ciVISAExpirationDate, moment(new Date).format('yyyy-MM-DD')));
        setCIBPCurrencyFactor(AccessData.IsDBNULL(itemSelect.ciCurrencyFactor, 1));
        // setCIBPLineNo(AccessData.IsDBNULL(itemSelect.ciLineNo, 0));
        // setCIBPQtyperUnitofMeasure(AccessData.IsDBNULL(itemSelect.ciQtyperUnitofMeasure, 0));
        // setCIBPVATBusPostingGroup(AccessData.IsDBNULL(itemSelect.ciVATBusPostingGroup, ''));
        setCIBPVATProdPostingGroup(AccessData.IsDBNULL(itemSelect.ciVATProdPostingGroup, ''));
        setCIBPVATAmount(AccessData.IsDBNULL(itemSelect.ciVATAmount, 0));
        setCIBPAmountIncludingVAT(AccessData.IsDBNULL(itemSelect.ciAmountIncludingVAT, 0));
        setCIBPVAT(AccessData.IsDBNULL(itemSelect.ciVAT, 0));
    };
    

    const HandlerRowInputChange = async (value, type, item) => {
        if (type === 3) {
            let v = parseInt(value);
            if (!v || v <= 0) {
                v = 0;
            }
            setCIBPQuota(v);
            let eq = v + parseInt(cibpAddadQuantity);
            setCIBPRemainingQuantity(eq);//Còn lại
            setCIBPEstimatedQuantity(eq - parseInt(cibpExportQuality));//Dự xuất -> ibpExportQuality: đã xuất
            let ttAmt = eq * cibpWinningBidPrice;
            setCIBPTotalAmount(ttAmt);
            let VAmt = ttAmt * (cibpVAT / 100) * parseFloat(cibpCurrencyFactor);
            setCIBPVATAmount(VAmt);
            let VBAmt = Math.round(ttAmt + VAmt);
            setCIBPAmountIncludingVAT(VBAmt);
        }        
        else if (type === 9) {
            setCIBPDescription(value);
        }
    }
    
    const handleSubmit = async () => {
        setLoading(true);      
        let check = 0;
        let error = '';
        if(!itemSelect || parseInt(cibpRowID) < 1){
            error +="Chưa chọn hàng hóa khách hàng cần chỉnh sửa!!!\r\n";
            check =1;
        }else{
            let s = `SELECT t.[ItemNo],t.[ProjectNo],SUM(t.[Quota]) [Quota],SUM(t.[AddedQuota]) [AddedQuota]
                    FROM (SELECT a.[Item No_] ItemNo,a.[Project No_] ProjectNo,
                    SUM(a.[Quota]+a.[Addad Quantity]) [Quota], 0 as [AddedQuota] 
                    FROM [Item By Project] a WITH(Nolock) 
                    WHERE a.[Project No_] = N'${cibpProjectNo}' AND a.[Item No_]=N'${cibpItemNo}' 
                    GROUP BY a.[Project No_],a.[Item No_]
                    UNION ALL 
                    SELECT a.[Item No_] ItemNo,a.[Project No_] ProjectNo,
                    0 as [Quota],SUM(a.[Quota]+a.[Addad Quantity]) [AddedQuota] 
                    FROM [Customer Item By Project] a WITH(Nolock) 
                    WHERE a.[Project No_] = N'${cibpProjectNo}' AND a.[Item No_]=N'${cibpItemNo}' AND a.[RowID]!=${parseInt(cibpRowID)}
                    GROUP BY a.[Project No_],a.[Item No_]) t GROUP BY t.[ItemNo],t.[ProjectNo];`;
            //console.log(s);
            let h = await AccessData.GetDataTable(id, pw, s);
            let list = ([]);
            let quota = 0;
            let quotaadded = 0;
            if (h) {
                list = h.value[0];
                if (list) {
                    quota = AccessData.IsDBNULL(list[0].Quota, 0);
                    quotaadded = AccessData.IsDBNULL(list[0].AddedQuota, 0);
                }
            }
            if (quotaadded + parseFloat(cibpQuota) > quota) {
                error += "Lỗi bạn đã nhập vượt số lượng được phép phân bổ ???\r\n" + AccessData.FormatCurrency(quotaadded + parseFloat(cibpQuota), 0, ",") + " > " + AccessData.FormatCurrency(quota, 0, ",") + " !!!\r\n";
                check = 1;
            }
        }    
        if (check > 0) {
            setNotic({
                result: 'error',
                message: error,
            });
            setLoading(false);
            return;
        } else {
            let strSQL = `UPDATE [Customer Item By Project] SET  
                [Quota]=${parseFloat(cibpQuota)},[Remaining Quantity]=${parseFloat(cibpRemainingQuantity)},[Estimated Quantity]=${parseFloat(cibpEstimatedQuantity)}
                ,[Amount Including VAT]=${parseFloat(cibpAmountIncludingVAT)}
                ,[VAT Amount]=${parseFloat(cibpVATAmount)}
                ,[Total Amount]=${parseFloat(cibpTotalAmount)}
                WHERE [Project No_] = N'${cibpProjectNo}' AND [Item No_]= N'${cibpItemNo}' AND [Customer No_] =N'${itemSelect.ciCustomerNo}'    
                AND [RowID]=${cibpRowID} AND [Bid]=0;`;
            let pC = await AccessData.SetDatabase(id, pw, strSQL);

            if (pC.value[0].toString() === 'success') {
                await GetListDef(PageF,itemSelect.ciProjectNo,itemSelect.ciCustomerNo);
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
    const [listUnitItem, setListUnitItem] = useState([]);
    const [listVATPro, setListVATPro] = useState([]);
    const [listVendor, setListVendor] = useState([]);
    const LoadData = async () => {
        let optwi = " AND a.[No_]=N'"+itemSelect.ciItemNo+"' AND v.[VAT Bus_ Posting Group] IN (SELECT TOP 1 [VAT Bus_ Posting Group] FROM [Customer] WHERE [No_]=N'" + parentRow.cBilltoCustomerNo + "') ";
        let h = await AccessData.GetListItem(id, pw, optwi);
        if (h) {
            setListItemSelect(h.value[0]);
        }
         h = null;
        h = await AccessData.GetListVendor(id, pw, "");
        if (h) {
            setListVendor(h.value[0]);
        }
        optwi = " AND i.[Item No_] = N'" + itemSelect.ciItemNo + "' ";
        h = null;
        h = await AccessData.GetListListUnitItem(id, pw, optwi);
        if (h) {
            setListUnitItem(h.value[0]);
        }
        optwi = " AND [VAT Bus_ Posting Group] = N'" + itemSelect.ciVATBusPostingGroup + "' ";
        h = null;
        h = await AccessData.GetListVATPro(id, pw, optwi);
        if (h) {
            setListVATPro(h.value[0]);
        }
        await handleClear();
    }

    return (
        <>
            <Modal>
                <Modal.Open
                    className="divbutonH bg-orange-300 hover:bg-orange-400"
                    title={<RiEdit2Line size={18} color="#fff" title="Chỉnh sửa hàng hóa khách hàng" />}
                    opens="edit"
                ></Modal.Open>
                <Modal.Body
                    name="edit"
                    title="Chỉnh sửa hàng hóa khách hàng"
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
                            <RowInput valueinput={cibpItemNo} List={listItemSelect} type={0} params={{
                                readOnly: true, allowClear: false, type: 1, kind: 'selectwitem', mode: '', showSearch: true,
                                title: 'Hàng hóa', require: " (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'bg-gray-100', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={cibpUnitofMeasureCode} List={listUnitItem} type={0} params={{
                                readOnly: true, allowClear: false, type: 2, kind: 'selectwitem', mode: '', showSearch: true,
                                title: 'ĐVT', require: " (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'bg-gray-100', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={cibpQuota} List={null} type={0} params={{
                                readOnly: false, allowClear: false, type: 3, kind: 'decimal', mode: '', showSearch: true,
                                title: 'Số lượng', require: " (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: '', inputstyle: 'appearance-none w-full py-1 px-1 font-bold outline-0 border-[#d6d6d6] border-b focus:border-[#8ad3fb] focus:border-[2px] text-right border rounded-md'
                            }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={cibpWinningBidPrice} List={null} type={0} params={{
                                readOnly: true, allowClear: false, type: 4, kind: 'decimal', mode: '', showSearch: true,
                                title: 'Giá trúng thầu', require: " (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'bg-gray-100', inputstyle: 'appearance-none w-full py-1 px-1 font-bold outline-0 border-[#d6d6d6] border-b focus:border-[#8ad3fb] focus:border-[2px] text-right border rounded-md'
                            }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={cibpVATProdPostingGroup} List={listVATPro} type={0} params={{
                                readOnly: true, allowClear: false, type: 5, kind: 'selectwitem', mode: '', showSearch: true,
                                title: 'Loại thuế VAT', require: " (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'bg-gray-100', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={cibpVAT} List={null} type={0} params={{
                                readOnly: true, allowClear: false, type: 6, kind: 'decimal', mode: '', showSearch: true,
                                title: 'Thuế VAT(%)', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md bg-gray-100', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange}/></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={cibpVATAmount} List={null} type={0} params={{
                                readOnly: true, allowClear: false, type: 7, kind: 'decimal', mode: '', showSearch: true,
                                title: 'Tiền thuế VAT', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md bg-gray-100', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange}/></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={cibpAmountIncludingVAT} List={null} type={0} params={{
                                readOnly: true, allowClear: false, type: 8, kind: 'decimal', mode: '', showSearch: true,
                                title: 'Thanh toán', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'bg-gray-100', inputstyle: 'appearance-none w-full py-1 px-1 font-bold outline-0 border-[#d6d6d6] border-b focus:border-[#8ad3fb] focus:border-[2px] text-right border rounded-md bg2Light2'
                            }} HandlerChange={HandlerRowInputChange}/></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={cibpDescription} List={null} type={0} params={{
                                readOnly: false, allowClear: false, type: 9, kind: 'textarea', mode: '', showSearch: true,
                                title: 'Ghi chú', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={cibpVendorNo} List={listVendor} type={0} params={{
                                readOnly: true, allowClear: false, type: 10, kind: 'selectwitem', mode: '', showSearch: true,
                                title: 'Nhà cung cấp', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'bg-gray-100', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} /></div>
                    </div>
                </Modal.Body>
            </Modal>
        </>
    );
}

export default Update;
