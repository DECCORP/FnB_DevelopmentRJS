//import { useState } from 'react';
import AccessData from '../../../../../AccessData/AccessData';
import {  Modal } from '../../../../Common';
import { useLocation } from 'react-router-dom';
//import { getEndOfMonth } from '../../../../Helpers/filterHelpers';
import moment from 'moment';
import { useAppContext } from '../../../../../Context/AppProvider';
import { IoIosTrash } from 'react-icons/io';

function Delete({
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
        if(itemSelect.RowID < 1 || itemSelect.No.toString().length < 1 || itemSelect.No.toString()===""){
            check = 1;
            error += 'Bạn chưa chọn dự án để hủy bỏ!!!\r\n';
        } else if(itemSelect.Status === 100 || itemSelect.Status === 104){
            check = 1;
            error += 'Trạng thái dự án không thể hủy bỏ!!!\r\n';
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
            let strSQL = `UPDATE [Project] SET [Status]=104,[Blocked]=1,[Last Date Modified] = '${now}',[Login ID] = N'${UserID}'
            WHERE [No_] = N'${itemSelect.No}' AND [RowID]=${itemSelect.RowID};
            UPDATE [Item By Project] set [Status]=104 WHERE [Project No_]=N''
            UPDATE [Customer By Project] set [Status]=104,[Login ID]=N'${UserID}',[Last Date Modified]= '${now}' WHERE [No_]=N'${itemSelect.No}';
            UPDATE [Customer Item By Project] set [Status]=104 WHERE [Project No_]=N'${itemSelect.No}';
            `;
            let pC = await AccessData.SetDatabase(id, pw, strSQL);
            if (pC.value[0].toString() === 'success') {
                await GetListDef(PageF);
                setNotic({
                    result: 'success',
                    message: `Bạn đã hủy bỏ ${itemSelect.No} thành công!!!`,
                });
                await ReloadDataSelected(itemSelect.No);
                setLoading(false);
                return { status: 'success' };
            } else {
                setNotic({
                    result: 'error',
                    message: `Lỗi không thể hủy bỏ??? ${pC.value[0].toString()}`,
                });
                setLoading(false);
            }
        }
    };

    return (
        <>
            <Modal>
                <Modal.Open
                    className="divbutonH bg-red-600 hover:bg-red-700"
                    title={<IoIosTrash size={18} color="#fff" title="Hủy bỏ dữ liệu" />}
                    opens="delete-row"
                />

                <Modal.Body
                    name="delete-row"
                    title={"Hủy bỏ dự án #" + itemSelect.No}
                    typeWModal="w"
                    closeBtn="d"
                    titleBtn="Yes"
                    typeBtn="warning"
                    handleSubmit={handleSubmit}
                >
                    <p className="leading-relaxed text-wrap">
                        Bạn chắc chắn muốn hủy bỏ dự án {itemSelect.No}{" "}???
                    </p>
                </Modal.Body>
            </Modal>
        </>
    );
}

export default Delete;
