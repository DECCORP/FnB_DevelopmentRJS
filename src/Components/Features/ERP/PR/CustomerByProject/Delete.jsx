//import { useState } from 'react';
import AccessData from '../../../../../AccessData/AccessData';
import {  Modal } from '../../../../Common';
import { useLocation } from 'react-router-dom';
import { useAppContext } from '../../../../../Context/AppProvider';
import { IoIosTrash } from 'react-icons/io';

function Delete({
    ClickRow,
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
        if(itemSelect.RowID < 1 || !itemSelect) {
            error +="Chưa chọn khách hàng cần xóa!!!\r\n";
            check =1;
        }else{
            let str = "SELECT [RowID],[Item No_] ItemNo FROM [Customer Item By Project] WHERE ([Export Quality] >0 OR [Quota]!=[Remaining Quantity]) AND ([Customer No_]=N'" + itemSelect.cBilltoCustomerNo + "' AND [Project No_] = N'" + itemSelect.cNo + "')";
            let h = await AccessData.GetDataTable(id, pw, str);
            if (h) {
                let a = h.value[0];
                if (a) {
                    for (let i = 0; i < a.length; i++) {
                        check = 1;
                        error += 'Hàng hóa ' + AccessData.IsDBNULL(a.ItemNo, "") + ' đã xuất/chuyển không thể xóa khách hàng!!!\r\n';
                    }
                }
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
            let strSQL = `DELETE FROM [Customer By Project] WHERE [RowID]=${itemSelect.RowID };
                        DELETE FROM [Customer Item By Project] WHERE [Project No_]=N'${itemSelect.cNo}' AND [Customer No_]=N'${itemSelect.cBilltoCustomerNo}';`; 
            let pC = await AccessData.SetDatabase(id, pw, strSQL);
            if (pC.value[0].toString() === 'success') {
                await GetListDef(PageF,itemSelect.cNo);
                setNotic({
                    result: 'success',
                    message: `Bạn đã xóa ${ AccessData.IsDBNULL(itemSelect.cBilltoCustomerNo, '')} thành công!!!`,
                });
                setLoading(false);
                ClickRow(null);
                return { status: 'success' };
            } else {
                setNotic({
                    result: 'error',
                    message: `Lỗi không thể xóa??? ${pC.value[0].toString()}`,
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
                    title={<IoIosTrash size={18} color="#fff" title="Xóa dữ liệu" />}
                    opens="delete-row"
                />

                <Modal.Body
                    name="delete-row"
                    title={"Xóa dự án #" + itemSelect.No}
                    typeWModal="w"
                    closeBtn="d"
                    titleBtn="Yes"
                    typeBtn="warning"
                    handleSubmit={handleSubmit}
                >
                    <p className="leading-relaxed text-wrap">
                        Bạn chắc chắn muốn xóa khách hàng dự án {itemSelect.cBilltoCustomerNo}{" "}???
                    </p>
                </Modal.Body>
            </Modal>
        </>
    );
}

export default Delete;
