import { useState } from "react";
import { RiEdit2Line } from "react-icons/ri";
import InputContainer from "../../../../Container/InputContainer";
import { Label, Modal, Input, TextArea } from "../../../../Common";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import AccessData from "../../../../../AccessData/AccessData";
// import SelectList from "../../../../Common/SelectList";
// import Checkbox from "../../../../Common/Checkbox";

// import {
//     strSQLToLocationCode,
//     strSQLToResponsibilityCenter,
//     strSQLFromLocationCode,
//     strSQLFromResponsibilityCenter,
//     strSQLFromSourceCode,
//     strNo,
//     strSQLToSourceCode,
//     strSQLStatus,
// } from "../../../../../SQLQueries/ERP/SM/TransferPlanningHeaderQueries";
import RowInput from "../../../../Views/RowInput/RowInput";
import moment from "moment";

function UpdateRow({
    ResetValueColumn,
    GetListDef,
    PageF,
    itemSelect,
    ReloadDataSelected
}) {
    const [TransferPlanningHeader, setTransferPlanningHeader] = useState(itemSelect);
    const { setLoading, setNotic } = useAppContext();
    const location = useLocation();
    const {
        id: idsql,
        pw: pwsql,
        UserID: userID,
        // ResponsibilityCenter: resOrder,
        // SourceCode: srcOrder,
        // Location: locaOrder,
    } = location.state.params.tb[0];

    const handleChange = (e) => {
        const { name, value } = e.target;

        setTransferPlanningHeader((pre) => ({
            ...pre,
            [name]: value,
        }));
    };
    const handleSelect = async (name, value, item) => {
        if (name === "No") {
            if (item) {
                let t = item.item;
                setTransferPlanningHeader((prev) => ({
                    ...prev,
                    [name]: value,
                    ["FromResponsibilityCenter"]: AccessData.IsDBNULL(t.ResponsibilityCenter, ""),
                    ["FromSourceCode"]: AccessData.IsDBNULL(t.SourceCode, ""),
                    ["FromLocationCode"]: AccessData.IsDBNULL(t.LocationCode, ""),
                }));
            }
        }
        else if (name === "ToSourceCode") {
            const ListData = ListRespon.filter((item) => {
                return item.item.SourceCode===value;
            });
            setListToRespon(ListData);
            setTransferPlanningHeader((prev) => ({
                ...prev,
                [name]: value,
                ["ToResponsibilityCenter"]: "",
                ["ToLocationCode"]: "",
            }));
        }
        else if (name === "ToResponsibilityCenter") {
            const ListData = ListLocation.filter((item) => {
                return item.item.ResponsibilityCenter===value;
            });
            setListToLocation(ListData);
            setTransferPlanningHeader((prev) => ({
                ...prev,
                [name]: value,
                ["ToLocationCode"]: "",
            }));
        }        
        else if (name === "SelltoCustomerNo") {
            setTransferPlanningHeader((prev) => ({
                ...prev,
                [name]: value,
                ["SelltoCustomerName"]: value,
            }));
        } else {
            setTransferPlanningHeader((prev) => ({
                ...prev,
                [name]: value,
            }));
        }
    };
    const HandlerRowInputChange = async (value, type, item) => {
        if (type === 1) {
            await handleSelect("No", value, item);
        }
        else if (type===2){
            await handleSelect("FromSourceCode", value, item);
        }
        else if (type===3){
            await handleSelect("FromResponsibilityCenter", value, item);
        }        
        else if (type===4){
            await handleSelect("FromLocationCode", value, item);
        }      
        else if (type===5){
            await handleSelect("ToSourceCode", value, item);
        }     
        else if (type===6){
            await handleSelect("ToResponsibilityCenter", value, item);
        }    
        else if (type===7){
            await handleSelect("ToLocationCode", value, item);
        }
    }

    const handleClear = () => {
        setTransferPlanningHeader(itemSelect);
    };

    const handleSubmit = async () => {
        setLoading(true);
        let result = "";
        let message = "";
        if (TransferPlanningHeader.FromSourceCode.length < 1 || TransferPlanningHeader.FromSourceCode==="") {
            result = "error";
            message = "Từ chi nhánh không được bỏ trống!";
        }
        else if (TransferPlanningHeader.FromResponsibilityCenter.length < 1 || TransferPlanningHeader.FromResponsibilityCenter==="") {
            result = "error";
            message = "Từ TTPP không được bỏ trống!";
        }
        else if (TransferPlanningHeader.FromLocationCode.length < 1 || TransferPlanningHeader.FromLocationCode==="") {
            result = "error";
            message = "Từ Kho không được bỏ trống!";
        }
        else if (TransferPlanningHeader.ToSourceCode.length < 1 || TransferPlanningHeader.ToSourceCode==="") {
            result = "error";
            message = "Đến chi nhánh không được bỏ trống!";
        }
        else if (TransferPlanningHeader.ToResponsibilityCenter.length < 1 || TransferPlanningHeader.ToResponsibilityCenter==="") {
            result = "error";
            message = "Đến TTPP không được bỏ trống!";
        }
        else if (TransferPlanningHeader.ToLocationCode.length < 1 || TransferPlanningHeader.ToLocationCode==="") {
            result = "error";
            message = "Đến kho không được bỏ trống!";
        }
        else if (TransferPlanningHeader.ToLocationCode === TransferPlanningHeader.FromLocationCode) {
            result = "error";
            message = "Bạn không thể chọn cùng kho để dự trù!";
        }
        if(result!=="" && message!==""){
            setNotic({
                result: result,
                message: message,
            });
            setLoading(false);
            return;
        }
        else {
            let UL = "";
            if(TransferPlanningHeader.FromLocationCode !== itemSelect.FromLocationCode){
                UL = `UPDATE [Transfer Planning Line] SET [From Location Code] = N'${TransferPlanningHeader.FromLocationCode}'`;
            }
            if(TransferPlanningHeader.ToLocationCode !== itemSelect.ToLocationCode){
                if(UL !==""){
                    UL += `,[To Location Code] = N'${TransferPlanningHeader.ToLocationCode}'`;
                }else{
                    UL = `UPDATE [Transfer Planning Line] SET [To Location Code] = N'${TransferPlanningHeader.ToLocationCode}'`;
                }                
            }
            if(UL !==""){
                UL += ` WHERE [Document No_] = N'${TransferPlanningHeader.No}';`
            }
            let strSQL = `
                    UPDATE [Transfer Planning Header] SET 
                        [From Location Code] = N'${TransferPlanningHeader.FromLocationCode}',
                        [To Source Code] = N'${TransferPlanningHeader.ToSourceCode}',
                        [To Responsibility Center] = N'${TransferPlanningHeader.ToResponsibilityCenter}',
                        [To location Code] = N'${TransferPlanningHeader.ToLocationCode}',
                        [Description] = N'${TransferPlanningHeader.Description}',
                        [Posting Date] = '${TransferPlanningHeader.PostingDate}',
                        [Document Date] = '${TransferPlanningHeader.DocumentDate}',
                        --[Shipment Date] = '${TransferPlanningHeader.ShipmentDate}',
                        --[Receipt Date] = '${TransferPlanningHeader.ReceiptDate}',
                        [Login ID] = N'${userID}',[Time]=GETDATE()
                    WHERE [RowID] =${TransferPlanningHeader.RowID} AND [No_]=N'${TransferPlanningHeader.No}';
                    ${UL!==""?UL:""}
                `;

            const pC = await AccessData.SetDatabase(idsql, pwsql, strSQL);

            if (pC.value[0].toString() === "success") {
                ResetValueColumn();
                await GetListDef(PageF);
                setLoading(false);
                await ReloadDataSelected(TransferPlanningHeader.No);
                // setNotic({
                //     result: "success",
                //     message: `Cập nhật thông tin ${TransferPlanningHeader.No} thành công!!!`,
                // });
                return { status: "success" };
            } else {
                setNotic({
                    result: "error",
                    message: `Lỗi không thể cập nhật??? ${pC.value[0]}`,
                });
                setLoading(false);
            }
        }

    };

    const [ListSourceCode, setListSourceCode] = useState([]);
    const [ListRespon, setListRespon] = useState([]);
    const [ListLocation, setListLocation] = useState([]);
    const [ListToRespon, setListToRespon] = useState([]);
    const [ListToLocation, setListToLocation] = useState([]);

    const LoadData = async () => {
        let OSc = "";
        let h = await AccessData.GetListSourceCode(idsql, pwsql, OSc);
        if (h) {
            let l = h.value[0];
            setListSourceCode(l);
        }
        OSc = "";
        h = await AccessData.GetListResponsibilityCenter(idsql, pwsql, OSc);
        if (h) {
            let l = h.value[0];
            setListRespon(l);
            
            const ListData = l.filter((item) => {
                return item.item.SourceCode===TransferPlanningHeader.ToSourceCode;
            });
            setListToRespon(ListData);
        }

        OSc = "";
        h = await AccessData.GetListLocation(idsql, pwsql, OSc);
        if (h) {
            let l = h.value[0];
            setListLocation(l);
            
            const ListData = l.filter((item) => {
                return item.item.ResponsibilityCenter===TransferPlanningHeader.ToResponsibilityCenter;
            });
            setListToLocation(ListData);
        }

        setTransferPlanningHeader(itemSelect);
    }



    return (


        <Modal>
            <Modal.Open
                className="divbutonH bg-orange-300 hover:bg-orange-400"
                title={<RiEdit2Line size={18} color="#fff" title="Chỉnh sửa đơn dự trù hàng" />}
                opens="update-report"
            ></Modal.Open>
            <Modal.Body
                name="update-report"
                title={"Chỉnh sửa đơn dự trù hàng #" + itemSelect.No}
                closeBtn
                titleBtn="Cập nhật"
                typeBtn="update"
                handleSubmit={handleSubmit}
                handleClear={handleClear}
                handleLoad={LoadData}
                loadData={true}
            >
                <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
                    {/* <RowInput valueinput={TransferPlanningHeader.No} List={ListDefaultNo} type={0} params={{
                      type: 1, kind: 'selectwitem', mode: '', showSearch: true,
                      title: 'Số', require: " (*)", bgstyle1: 'flex flex-row flex-wrap mb-4 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full',
                      titlestyle: '', bgstyle3: 'w-3/4 max-[599px]:w-full', borderfull: '', inputstyle: ''
                  }} HandlerChange={HandlerRowInputChange} /> */}
                    <RowInput valueinput={TransferPlanningHeader.FromSourceCode} List={ListSourceCode} type={0} params={{
                        type: 2, kind: 'selectwitem', readOnly: true, mode: '', showSearch: true,
                        title: 'Từ chi nhánh', require: " (*)", bgstyle1: 'flex flex-row flex-wrap mb-4 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full',
                        titlestyle: '', bgstyle3: 'w-3/4 max-[599px]:w-full', borderfull: '', inputstyle: ''
                    }} HandlerChange={HandlerRowInputChange} />
                    <RowInput valueinput={TransferPlanningHeader.FromResponsibilityCenter} List={ListRespon} type={0} params={{
                        type: 3, kind: 'selectwitem', readOnly: true, mode: '', showSearch: true,
                        title: 'Từ TTPP', require: " (*)", bgstyle1: 'flex flex-row flex-wrap mb-4 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full',
                        titlestyle: '', bgstyle3: 'w-3/4 max-[599px]:w-full', borderfull: '', inputstyle: ''
                    }} HandlerChange={HandlerRowInputChange} />
                    <RowInput valueinput={TransferPlanningHeader.FromLocationCode} List={ListLocation} type={0} params={{
                        type: 4, kind: 'selectwitem', mode: '', showSearch: true,
                        title: 'Từ kho', require: " (*)", bgstyle1: 'flex flex-row flex-wrap mb-4 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full',
                        titlestyle: '', bgstyle3: 'w-3/4 max-[599px]:w-full', borderfull: '', inputstyle: ''
                    }} HandlerChange={HandlerRowInputChange} />
                    <RowInput valueinput={TransferPlanningHeader.ToSourceCode} List={ListSourceCode} type={0} params={{
                        type: 5, kind: 'selectwitem', mode: '', showSearch: true,
                        title: 'Đến chi nhánh', require: " (*)", bgstyle1: 'flex flex-row flex-wrap mb-4 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full',
                        titlestyle: '', bgstyle3: 'w-3/4 max-[599px]:w-full', borderfull: '', inputstyle: ''
                    }} HandlerChange={HandlerRowInputChange} />
                    <RowInput valueinput={TransferPlanningHeader.ToResponsibilityCenter} List={ListToRespon} type={0} params={{
                        type: 6, kind: 'selectwitem', mode: '', showSearch: true,
                        title: 'Đến TTPP', require: " (*)", bgstyle1: 'flex flex-row flex-wrap mb-4 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full',
                        titlestyle: '', bgstyle3: 'w-3/4 max-[599px]:w-full', borderfull: '', inputstyle: ''
                    }} HandlerChange={HandlerRowInputChange} />
                    <RowInput valueinput={TransferPlanningHeader.ToLocationCode} List={ListToLocation} type={0} params={{
                        type: 7, kind: 'selectwitem', mode: '', showSearch: true,
                        title: 'Đến kho', require: " (*)", bgstyle1: 'flex flex-row flex-wrap mb-4 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full',
                        titlestyle: '', bgstyle3: 'w-3/4 max-[599px]:w-full', borderfull: '', inputstyle: ''
                    }} HandlerChange={HandlerRowInputChange} />
                    <InputContainer>
                        <div className="w-1/4 max-[599px]:w-full">
                            <Label name="Ghi chú:" />
                        </div>
                        <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                            <TextArea
                                id="Description"
                                name="Description"
                                value={TransferPlanningHeader.Description}
                                onChange={handleChange}
                                className="rounded-md"
                            />
                        </div>
                    </InputContainer>
                    <InputContainer>
                        <div className="w-1/4 max-[599px]:w-full">
                            <Label name="Ngày ghi số:" />
                        </div>
                        <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                            <Input
                                id="PostingDate"
                                type="date"
                                name="PostingDate"
                                value={moment(TransferPlanningHeader.PostingDate).format("yyyy-MM-DD")}
                                onChange={handleChange}
                                readOnly
                            />
                        </div>
                    </InputContainer>


                    <InputContainer>
                        <div className="w-1/4 max-[599px]:w-full">
                            <Label name="Ngày chứng từ:" />
                        </div>
                        <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                            <Input
                                id="DocumentDate"
                                type="date"
                                name="DocumentDate"
                                value={moment(TransferPlanningHeader.DocumentDate).format("yyyy-MM-DD")}
                                onChange={handleChange}
                            />
                        </div>
                    </InputContainer>


                    {/* <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Ngày xuất hàng:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="ShipmentDate"
                                    type="date"
                                    name="ShipmentDate"
                                    value={TransferPlanningHeader.ShipmentDate}
                                    onChange={handleChange}
                                />
                            </div>
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Ngày nhập:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="ReceiptDate"
                                    type="date"
                                    name="ReceiptDate"
                                    value={TransferPlanningHeader.ReceiptDate}
                                    onChange={handleChange}
                                />
                            </div>
                        </InputContainer>


                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Trạng thái" />
                            </div>
                            <div className="w-3/4 ">
                                <SelectList
                                    //defaultValue={TransferPlanningHeader.AccountType}
                                    name="Status"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={TransferPlanningHeader.Status}
                                    strSQL={strSQLStatus}
                                />
                            </div>
                        </InputContainer>


                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Login ID:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="LoginID"
                                    name="LoginID"
                                    value={TransferPlanningHeader.LoginID = userID}
                                    onChange={handleChange}

                                />
                            </div>
                        </InputContainer>


                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Time:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="Time"
                                    type="datetime-local"
                                    name="Time"
                                    value={TransferPlanningHeader.Time}
                                    onChange={handleChange}
                                />
                            </div>
                        </InputContainer> */}

                </div>

            </Modal.Body>
        </Modal>
    );
}

export default UpdateRow;