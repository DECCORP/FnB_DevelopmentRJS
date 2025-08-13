import React, {useEffect, useState} from 'react';
// import * as Icons from "react-icons/bs";
// import * as IconsFa from "react-icons/fa6";
// import * as IconsMd from "react-icons/md";
// import * as IconsRi from "react-icons/ri";
// import * as IconsTi from "react-icons/tfi";
import { GrClose } from "react-icons/gr";
// import { IoIosTrash } from "react-icons/io";
import AccessData from '../../AccessData/AccessData';
import moment from 'moment';
import { debounce } from 'lodash';
import Loading2 from '../Assets/Loading2.gif';
import Report from '../Views/Reports/Report';
import { useAppContext } from '../../Context/AppProvider';
import { useLocation } from 'react-router-dom';
export default function PrintingEx(props) {
    //const itemSelect = props.itemSelect; 
    const {setLoading}=useAppContext();
    const location = useLocation();
    const {
        id: idsql,
        pw: pwsql,
        // UserID: userID,
        // EmployeeNo: EmployeeNo,
        // ResponsibilityCenter: resOrder,
        // SourceCode: srcOrder,
        // LocationCode: LocationCode,
    } = location.state.params.tb[0];
    
    const [tiltlere, setTiltlere] = useState("");
    const [listDef, setListDef] = useState([]);
    const GetListDef = async (p) =>{
        setLoading(true);
        let strSQL = `SELECT TOP 10 [No_] [No],[Name],[Class],[Item Category Code] [ItemCategoryCode]
        FROM [Item]       
        ORDER BY [No_]; `;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let list = h.value[0];
            setListDef(list);
            setLoading(false);
        }
        setLoading(false); 
    }

    /////////Code mẫu nút in tại màn hình gọi mẫu in
    // const ReturnModal = () => {
    //     if (typeModal === 1000) {//Print monitor
    //         return (
    //             <div className="modaldiv3">
    //                 <PrintingEx itemSelect={itemSelect} Close={CloseModal} />
    //             </div>
    //         );
    //     }
    // }


    useEffect(() => {       
        (async () => {
            await GetListDef(1);
            setTiltlere("Phiếu xuất kho #0000 Khách hàng ABCDDD ngày 22222222222");
        })();
    }, [props]);
    return(
        <>
            <Report type={0} Close={props.Close} namereport={"PHIẾU XUẤT KHO"} codereport={"BM00000"} Title={tiltlere} params={{}} 
                Content={
                    <>
                        {listDef.length > 0 ? (
                            <>
                                <table className="w-full h-auto">
                                    <thead>
                                        <tr>
                                            <th className='text-center min-w-10 max-w-10 w-10'>{""}</th>
                                            <th className='text-center min-w-32 max-w-32 w-32'>{"Mã"}</th>
                                            <th className='text-center min-w-72 max-w-72 w-72'>{"Tên"}</th>
                                            <th className='text-center min-w-32 max-w-32 w-32'>{"Phân loại"}</th>
                                            <th className='text-center min-w-32 max-w-32w-32'>{"Nhóm"}</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {listDef.map((item, i) => {
                                            return (
                                                <tr key={i + 1}>
                                                    <td className='min-w-10 max-w-10 w-10'>{i+1}</td>
                                                    <td className='min-w-32 max-w-32 w-32'>{item.No}</td>
                                                    <td className='min-w-72 max-w-72 w-72'>{item.Name}</td>
                                                    <td className='min-w-32 max-w-32 w-32'>{item.ItemCategoryCode}</td>
                                                    <td className='min-w-32 max-w-32 w-32'>{item.Class}</td>
                                                </tr>
                                            );
                                        })}
                                        
                                    </tbody>
                                </table>
                            </>
                        ) : (null)}
                    </>
                }
            />
        </>
    );
}

