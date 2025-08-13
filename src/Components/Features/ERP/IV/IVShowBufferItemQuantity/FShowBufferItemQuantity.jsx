import {  Modal } from "../../../../Common";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import IVShowBufferItemQuantity from "../../../../Entities/ERP/IV/IVShowBufferItemQuantity";
import { FaList } from "react-icons/fa";
import { useEffect, useState } from "react";

function FShowBufferItemQuantity({
    itemSelect,
    ItemNo,
    ResponsibilityCenter,
    SourceCode,
    LocationCode,
    UOMName,
    QtyperUnitofMeasure
}) {
    const location = useLocation();
    // const {
    //     id: idsql,
    //     pw: pwsql,
    //     UserID: userID,
    // } = location.state.params.tb[0];    
    const [data] = useState(location.state.params);
    const [filters, setFilters] = useState({
        ItemNo: '',
        ResponsibilityCenter: '',
        SourceCode: '',
        LocationCode: '',
        UOMName: '',
        QtyperUnitofMeasure: 0
    });
    const handleClear = async () => {
        setFilters((pre) => ({
            ...pre,
            ["ItemNo"]: '',
            ["ResponsibilityCenter"]: '',
            ["SourceCode"]: '',
            ["LocationCode"]: '',
            ["UOMName"]: '',
            ["QtyperUnitofMeasure"]: 0,
        }));
    }
    useEffect(() => {
        (async () => {
            setFilters((pre) => ({
                ...pre,
                ["ItemNo"]: ItemNo,
                ["ResponsibilityCenter"]: ResponsibilityCenter,
                ["SourceCode"]: SourceCode,
                ["LocationCode"]: LocationCode,
                ["UOMName"]: UOMName,
                ["QtyperUnitofMeasure"]: QtyperUnitofMeasure,
            }));
        })();
    }, [itemSelect?.RowID]);



    return (


        <Modal>
            <Modal.Open
                className="divbutonH bg-blue-800 hover:bg-blue-700"
                title={<FaList size={14} color="#fff" title="Xem thông tin đơn hàng treo" />}
                opens="update-report"
            ></Modal.Open>
            <Modal.Body
                name="update-report"
                title={"Xem thông tin đơn hàng treo #" }
                bodyClass={`relative p-3 flex-auto min-h-20 max-h-[calc(100vh-60px)] min-w-[300px] overflow-x-auto text-justify text-[#000] text-[14px]`}
                //closeBtn
                //titleBtn="Cập nhật"
                typeBtn="update"
                //handleSubmit={handleSubmit}
                handleClear={handleClear}
                // handleLoad={LoadData}
                // loadData={true}
            >
                <div className="relative flex h-[calc(100vh-100px)] overflow-x-auto flex-wrap px-1 w-[calc(100vw-70px)]">
                    <IVShowBufferItemQuantity type={0} {...filters} data={data} codemenu={location.state.codemenu} header={itemSelect} Doctype={1}
                        params={{ItemNo: filters.ItemNo, ResponsibilityCenter: filters.ResponsibilityCenter, SourceCode: filters.SourceCode, LocationCode: filters.LocationCode
                            , UOMName: filters.UOMName, QtyperUnitofMeasure: filters.QtyperUnitofMeasure
                        }} />
                </div>

            </Modal.Body>
        </Modal>
    );
}

export default FShowBufferItemQuantity;