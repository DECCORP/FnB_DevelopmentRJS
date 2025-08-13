//import { useState } from 'react';
import AccessData from '../../../../../AccessData/AccessData';
import { useLocation } from 'react-router-dom';
//import { getEndOfMonth } from '../../../../Helpers/filterHelpers';
import moment from 'moment';
import { useAppContext } from '../../../../../Context/AppProvider';
import Button from '../../../../Views/Button/Button';

function Submit({
    ReloadDataSelected,
    GetListDef,
    itemSelect,
    PageF
}) {
    const { id, pw,UserID } = useLocation().state.params.tb[0];

    const { setLoading, setNotic } = useAppContext();

    const handleSubmit = async () => {
        setLoading(true);              
        let check = 0;
        let error = ''; 
        let AIV = 0;
        let VBA = 0;
        let VA = 0;
        if(itemSelect.RowID < 1 || itemSelect.No.toString().length < 1 || itemSelect.No.toString()===""){
            check = 1;
            error += 'Bạn chưa chọn dự án để xác nhận!!!\r\n';
        } else if(itemSelect.Status > 1){
            check = 1;
            error += 'Trạng thái dự án không thể xác nhận!!!\r\n';
        } else{
            let s = `SELECT SUM(t.[countibp]) [countibp],SUM(t.[countcbp]) [countcbp],SUM(t.[countcibp]) [countcibp],SUM(t.[VATAmount]) [TotalAmount],SUM(t.[VATAmount]) [VATAmount],SUM(t.[AmountIncludingVAT]) [AmountIncludingVAT]  
                    FROM ( 
                    SELECT COUNT(*) [countibp],0 [countcbp],0 [countcibp],SUM([Total Amount]) [TotalAmount],SUM([VAT Amount]) [VATAmount],SUM([Amount Including VAT]) [AmountIncludingVAT] FROM [Item By Project] WHERE [Project No_] = N'${itemSelect.No}' 
                    UNION ALL 
                    SELECT 0 [countibp],COUNT(*) [countcbp],0 [countcibp],0 [TotalAmount],0 [VATAmount],0 [AmountIncludingVAT] FROM [Customer By Project] WHERE [No_] = N'${itemSelect.No}' 
                    UNION ALL 
                    SELECT 0 [countibp],0 [countcbp],COUNT(*) [countcibp],0 [TotalAmount],0 [VATAmount],0 [AmountIncludingVAT] FROM [Customer Item By Project] WHERE [Project No_] = N'${itemSelect.No}' 
                    ) t;`;
            let countcbp = 0;
            let countibp = 0;
            let h = await AccessData.GetDataTable(id, pw, s);
            let list = ([]);
            if (h) {
                list = h.value[0];
                if (list) {
                    countibp = AccessData.IsDBNULL(list[0].countibp, 0);
                    countcbp = AccessData.IsDBNULL(list[0].countcbp, 0);
                    AIV = AccessData.IsDBNULL(list[0].AmountIncludingVAT, 0);
                    VBA = AccessData.IsDBNULL(list[0].TotalAmount, 0);
                    VA = AccessData.IsDBNULL(list[0].VATAmount, 0);
                }
            }
            if (parseInt(countibp) < 1) {
                check = 1;
                error += 'Hồ sơ thầu chưa khai báo hàng hóa!!!\r\n';
            }
            if (parseInt(countcbp) < 1) {
                check = 1;
                error += 'Hồ sơ thầu chưa khai báo khách hàng!!!\r\n';
            }
        }   
        if (check >0) {
            setNotic({
                result: 'error',
                message: error,
            });
            setLoading(false);
            return;
        } else {
            const now = moment(new Date()).format('yyyy-MM-DD');
            let strSQL = `UPDATE [Project] set [Profile Amount]=${AIV},[VAT Base Amount]=${VBA},[VAT Amount]=${VA},[Status]=2,[Login ID]=N'${UserID}',[Last Date Modified]='${now}' WHERE [No_] = N'${itemSelect.No}'; 
                UPDATE [Item By Project] set [Status]=2 WHERE [Project No_] = N'${itemSelect.No}'; 
                UPDATE [Customer By Project] set [Status]=2,[Login ID]=N'${UserID}',[Last Date Modified]='${now}' WHERE [No_] = N'${itemSelect.No}'; 
                UPDATE [Customer Item By Project] set [Status]=2 WHERE [Project No_] = N'${itemSelect.No}'`; 
            let pC = await AccessData.SetDatabase(id, pw, strSQL);
            if (pC.value[0].toString() === 'success') {
                await GetListDef(PageF);
                await ReloadDataSelected(itemSelect.No);
                setNotic({
                    result: 'success',
                    message: `Bạn đã xác nhận ${itemSelect.No} thành công!!!`,
                });
                await ReloadDataSelected(itemSelect.No);
                setLoading(false);
                return { status: 'success' };
            } else {
                setNotic({
                    result: 'error',
                    message: `Lỗi không thể xác nhận??? ${pC.value[0].toString()}`,
                });
                setLoading(false);
            }
        }
    };

    return (
        <>
            <Button type={1} item={null} hide={false} title={"Xác nhận"} 
                HandleButtonClick={handleSubmit} 
                params={{ bgstyle1: "hover:bg-blue-200", titlestyle: "text-blue-800 font-medium" }} />
        </>
    );
}

export default Submit;
