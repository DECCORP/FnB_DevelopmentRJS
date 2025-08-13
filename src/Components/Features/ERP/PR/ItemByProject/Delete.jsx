//import { useState } from 'react';
import AccessData from '../../../../../AccessData/AccessData';
import {  Modal } from '../../../../Common';
import { useLocation } from 'react-router-dom';
import { useAppContext } from '../../../../../Context/AppProvider';
import { IoIosTrash } from 'react-icons/io';

function Delete({
    setItemSelect,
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
        if(itemSelect?.RowID < 1){
            check = 1;
            error += 'Bạn chưa chọn hàng hóa để xóa!!!\r\n';
        } 
        else if (parseInt(itemSelect?.ExportQuality) > 0 || itemSelect?.Quota !== itemSelect?.RemainingQuantity) {
            check = 1;
            error += 'Hàng hóa đã xuất thể xóa!!!\r\n';
        }  
        else {
            let str = "SELECT TOP 1 RowID FROM [Customer Item By Project] WHERE [Project No_]=N'" + AccessData.IsDBNULL(itemSelect.ProjectNo, '') + "' AND [Item No_]=N'" + AccessData.IsDBNULL(itemSelect.ItemNo, '') + "';";
            let h = await AccessData.GetDataTable(id, pw, str);
            if (h) {
                let r = h.value[0];
                if (r) {
                    if (parseInt(AccessData.IsDBNULL(r.RowID, 0)) > 0) {
                        check = 1;
                        error += "Hàng hóa " + AccessData.IsDBNULL(itemSelect.ItemNo, '') + " đã tồn tại bên khách hàng không thể xóa!!!\r\n";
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
            let strSQL=`DELETE FROM [Item By Project] WHERE [RowID] =${AccessData.IsDBNULL(itemSelect.RowID,0)};`;
            let pC = await AccessData.SetDatabase(id, pw, strSQL);
            if (pC.value[0].toString() === 'success') {
                await GetListDef(PageF);
                setNotic({
                    result: 'success',
                    message: `Bạn đã xóa ${ AccessData.IsDBNULL(itemSelect.ItemNo, '')} thành công!!!`,
                });
                setLoading(false);
                setItemSelect([]);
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
