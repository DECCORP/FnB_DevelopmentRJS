//import { useState } from 'react';
import AccessData from '../../../../../AccessData/AccessData';
import {  Modal } from '../../../../Common';
import { useLocation } from 'react-router-dom';
import { useAppContext } from '../../../../../Context/AppProvider';
import { IoIosTrash } from 'react-icons/io';

function Delete({
    header,
    GetListDef,
    itemSelect,
    setItemSelect,
    PageF
}) {
    const { id, pw } = useLocation().state.params.tb[0];

    const { setLoading, setNotic } = useAppContext();

    const handleSubmit = async () => {
        setLoading(true);              
        let check = 0;
        let error = ''; 
         let rid = AccessData.IsDBNULL(itemSelect?.RowID,0);
        if( rid< 1){
            check = 1;
            error += 'Bạn chưa chọn dòng dữ liệu cần xóa!!!\r\n';
        }  
        else if(parseInt(header?.Status)>1){
            check = 1;
            error += 'Hồ sơ thầu đã khóa không thể xóa!!!\r\n';
        } 
        else if(parseInt(itemSelect?.cibpExportQuality)>0){
            check = 1;
            error += 'Hàng hóa đã xuất không thể xóa!!!\r\n';
        }       
        if (check >0) {
            setNotic({
                result: 'error',
                message: error,
            });
            setLoading(false);
            return;
        } else {
            let strSQL = `DELETE FROM [Customer Item By Project] WHERE [RowID]=${rid};`;
            let pC = await AccessData.SetDatabase(id, pw, strSQL);
            if (pC.value[0].toString() === 'success') {
                await GetListDef(PageF,itemSelect.ciProjectNo,itemSelect.ciCustomerNo);
                setNotic({
                    result: 'success',
                    message: `Bạn đã xóa ${ AccessData.IsDBNULL(itemSelect?.ciItemNo, '')} thành công!!!`,
                });
                setItemSelect([]);
                setLoading(false);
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
                        Bạn chắc chắn muốn xóa hàng hóa dự án {itemSelect.ItemNo}{" "}???
                    </p>
                </Modal.Body>
            </Modal>
        </>
    );
}

export default Delete;
