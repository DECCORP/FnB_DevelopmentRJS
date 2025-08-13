//import { useState } from 'react';
import AccessData from '../../../../../AccessData/AccessData';
import { useLocation } from 'react-router-dom';
//import { getEndOfMonth } from '../../../../Helpers/filterHelpers';
import moment from 'moment';
import { useAppContext } from '../../../../../Context/AppProvider';
import Button from '../../../../Views/Button/Button';

function Approve({
    ReloadDataSelected,
    GetListDef,
    itemSelect,
    PageF
}) {
    const { id, pw } = useLocation().state.params.tb[0];

    const { setLoading, setNotic } = useAppContext();

    const handleSubmit = async () => {
        setLoading(true);              
        let check = 0;
        let error = ''; 
        if(itemSelect.RowID < 1 || itemSelect.No.toString().length < 1 || itemSelect.No.toString()===""){
            check = 1;
            error += 'Bạn chưa chọn dự án để duyệt!!!\r\n';
        } else if(itemSelect.Status !== 2){
            check = 1;
            error += 'Trạng thái dự án không thể duyệt!!!\r\n';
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
            let strSQL = `UPDATE [Project] set [Status]=3,[Last Date Modified]='${now}' WHERE [No_] = N'${itemSelect.No}'; 
                UPDATE [Item By Project] set [Status]=3 WHERE [Project No_] = N'${itemSelect.No}'; 
                UPDATE [Customer By Project] set [Status]=3,[Last Date Modified]='${now}' WHERE [No_] = N'${itemSelect.No}'; 
                UPDATE [Customer Item By Project] set [Status]=3 WHERE [Project No_] = N'${itemSelect.No}'`; 
            let pC = await AccessData.SetDatabase(id, pw, strSQL);
            if (pC.value[0].toString() === 'success') {
                await GetListDef(PageF);
                await ReloadDataSelected(itemSelect.No);
                setNotic({
                    result: 'success',
                    message: `Bạn đã duyệt ${itemSelect.No} thành công!!!`,
                });
                await ReloadDataSelected(itemSelect.No);
                setLoading(false);
                return { status: 'success' };
            } else {
                setNotic({
                    result: 'error',
                    message: `Lỗi không thể duyệt??? ${pC.value[0].toString()}`,
                });
                setLoading(false);
            }
        }
    };

    return (
        <>
            <Button type={1} item={null} hide={false} title={"Phê duyệt"} 
                HandleButtonClick={handleSubmit} 
                params={{ bgstyle1: "hover:bg-blue-200", titlestyle: "text-blue-800 font-medium" }} />
        </>
    );
}

export default Approve;
