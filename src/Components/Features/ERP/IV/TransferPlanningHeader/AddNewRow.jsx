import InputContainer from "../../../../Container/InputContainer";
import { FaPlus } from "react-icons/fa6";
import Label from "../../../../Common/Label";
// import SelectList from "../../../../Common/SelectList";
import moment from "moment";
import { useState } from "react";
import Modal from "../../../../Common/Modal";
import Input from "../../../../Common/Input";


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

import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import RowInput from "../../../../Views/RowInput/RowInput";
import { TextArea } from "../../../../Common";

function AddNewRow({ ResetValueColumn, GetListDef, PageF, listDef, ReloadDataSelected, setTabview }) {
    const { setLoading, setNotic } = useAppContext();
    const location = useLocation();

    const {
        id: idsql,
        pw: pwsql,
        UserID: userID,
        ResponsibilityCenter: resOrder,
        SourceCode: srcOrder,
        Location: locaOrder,
    } = location.state.params.tb[0];

    const initTransferPlanningHeader = {
        No: '', // NVARCHAR
        FromSourceCode: '', // NVARCHAR
        FromResponsibilityCenter: '', // NVARCHAR
        FromLocationCode: '', // NVARCHAR
        ToSourceCode: '', // DECIMAL
        ToResponsibilityCenter: '', // NVARCHAR
        TolocationCode: '', // INT (giữ nguyên)
        Description: '', // DATETIME
        PostingDate: moment(new Date()).format("yyyy-MM-DD"), // DATETIME
        DocumentDate: moment(new Date()).format("yyyy-MM-DD"), // NVARCHAR
        ShipmentDate: moment(new Date()).format("yyyy-MM-DD"), // DATETIME
        ReceiptDate: moment(new Date()).format("yyyy-MM-DD"), // DATETIME
        Status: 0, // NVARCHAR
        LoginID: userID, // NVARCHAR
        Time: moment(new Date()).format("YYYY-MM-DD HH:mm:ss"),
        TransactionType: '0'
    };

    const [TransferPlanningHeader, setTransferPlanningHeader] = useState(initTransferPlanningHeader);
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
                return item.item.SourceCode === value;
            });
            setListToRespon(ListData);
            setTransferPlanningHeader((prev) => ({
                ...prev,
                [name]: value,
                ["ToResponsibilityCenter"]: "",
                ["TolocationCode"]: "",
            }));
        }
        else if (name === "ToResponsibilityCenter") {
            const ListData = ListLocation.filter((item) => {
                return item.item.ResponsibilityCenter === value;
            });
            setListToLocation(ListData);
            setTransferPlanningHeader((prev) => ({
                ...prev,
                [name]: value,
                ["TolocationCode"]: "",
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
    const handleClear = () => {
        setTransferPlanningHeader(initTransferPlanningHeader);
    };


    const handleSubmit = async () => {
        setLoading(true);
        let result = "";
        let message = "";
        if (TransferPlanningHeader.No.length < 1 || TransferPlanningHeader.No === "") {
            result = "error";
            message = "Chưa chọn số!";
        }
        else if (TransferPlanningHeader.FromSourceCode.length < 1 || TransferPlanningHeader.FromSourceCode === "") {
            result = "error";
            message = "Từ chi nhánh không được bỏ trống!";
        }
        else if (TransferPlanningHeader.FromResponsibilityCenter.length < 1 || TransferPlanningHeader.FromResponsibilityCenter === "") {
            result = "error";
            message = "Từ TTPP không được bỏ trống!";
        }
        else if (TransferPlanningHeader.FromLocationCode.length < 1 || TransferPlanningHeader.FromLocationCode === "") {
            result = "error";
            message = "Từ Kho không được bỏ trống!";
        }
        else if (TransferPlanningHeader.ToSourceCode.length < 1 || TransferPlanningHeader.ToSourceCode === "") {
            result = "error";
            message = "Đến chi nhánh không được bỏ trống!";
        }
        else if (TransferPlanningHeader.ToResponsibilityCenter.length < 1 || TransferPlanningHeader.ToResponsibilityCenter === "") {
            result = "error";
            message = "Đến TTPP không được bỏ trống!";
        }
        else if (TransferPlanningHeader.TolocationCode.length < 1 || TransferPlanningHeader.TolocationCode === "") {
            result = "error";
            message = "Đến kho không được bỏ trống!";
        }
        else if (TransferPlanningHeader.TolocationCode === TransferPlanningHeader.FromLocationCode) {
            result = "error";
            message = "Bạn không thể chọn cùng kho để dự trù!";
        }
        if (result !== "" && message !== "") {
            setNotic({
                result: result,
                message: message,
            });
            setLoading(false);
            return;
        }
        else {
            let strcolin =
                "[No_],[From Source Code],[From Responsibility Center],[From Location Code],[To Source Code],[To Responsibility Center],[To Location Code],[Description],[Posting Date],[Document Date],[Shipment Date],[Receipt Date],[Status],[Login ID],[Time],[Transaction Type]";
            let strSQL = await AccessData.GetListColumnTableMultiDatabase(
                idsql,
                pwsql,
                ["Transfer Planning Header"],
                [strcolin],
                [TransferPlanningHeader],
                [
                    [
                        "[No_]", "[From Location Code]", "[To location Code]"
                    ]
                ]
            );
            let no = await AccessData.GenerateOrderNo(
                idsql,
                pwsql,
                "Transfer",
                `AND [Code]='${TransferPlanningHeader.No}'`);
            if (no === "") {
                setNotic({
                    result: "error",
                    message: "Lỗi không thể tạo số chứng từ",
                });
                setLoading(false);
                return;
            } else {
                strSQL = strSQL.replaceAll(
                    "0_0[No_]0_", no

                );

                strSQL = strSQL.replaceAll(
                    "0_0[From Location Code]0_",
                    AccessData.IsDBNULL(
                        TransferPlanningHeader.FromLocationCode.toString().replace(/,/g, "|"),
                        ""
                    )
                )

                strSQL = strSQL.replaceAll(
                    "0_0[To location Code]0_",
                    AccessData.IsDBNULL(
                        TransferPlanningHeader.TolocationCode.toString().replace(/,/g, "|"),
                        ""
                    )
                )
                let pC = await AccessData.SetDatabase(idsql, pwsql, strSQL);
                if (pC.value[0].toString() === "success") {
                    ResetValueColumn();
                    await GetListDef(PageF);
                    setNotic({
                        result: "success",
                        message: "Tạo đơn dự trù hàng thành công",
                    });
                    await ReloadDataSelected(no);
                    setTabview("d");
                    handleClear();
                    setLoading(false);
                    return { status: "success" };
                } else {
                    setNotic({
                        result: "error",
                        message: `Lỗi không thể đơn dự trù hàng??? ${pC.value[0].toString()}`,
                    });
                    setLoading(false);
                }
            }

            setLoading(false);

        }

    };

    const GetDefaultNo = async () => {
        setLoading(true);
        let strSQL = `SELECT [Code], [Description],[Responsibility Center] [ResponsibilityCenter],
            [Source Code] [SourceCode],[Location Code] [LocationCode] FROM [No_ Series Line] 
            WHERE [Series Code]=(SELECT TOP 1 Transfer FROM [Number Sequence]) and [Open]=0 and [Type]=0
            ${AccessData.CheckRange(" AND ", "[Responsibility Center]", resOrder, 0)}
            ${AccessData.CheckRange(" AND ", "[Source Code]", srcOrder, 0)}
            ${AccessData.CheckRange(" AND ", "[Location Code]", locaOrder, 0)}
        `;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let list = h.value[0];
            if (list && parseInt(list.length) === 1) {
                setTransferPlanningHeader((prev) => ({
                    ...prev,
                    ["FromResponsibilityCenter"]: AccessData.IsDBNULL(list[0].ResponsibilityCenter, ""),
                    ["FromSourceCode"]: AccessData.IsDBNULL(list[0].SourceCode, ""),
                    ["FromLocationCode"]: AccessData.IsDBNULL(list[0].LocationCode, ""),
                    ["No"]: AccessData.IsDBNULL(list[0].Code, ""),
                }));
            } else {
                const ListData = list.map((item) => ({
                    label: item.Code + " " + item.Description,
                    value: item.Code,
                    item: item
                }));
                setListDefaultNo(ListData);
            }
        }
        setLoading(false);
    }

    const HandlerRowInputChange = async (value, type, item) => {
        if (type === 1) {
            await handleSelect("No", value, item);
        }
        else if (type === 2) {
            await handleSelect("FromSourceCode", value, item);
        }
        else if (type === 3) {
            await handleSelect("FromResponsibilityCenter", value, item);
        }
        else if (type === 4) {
            await handleSelect("FromLocationCode", value, item);
        }
        else if (type === 5) {
            await handleSelect("ToSourceCode", value, item);
        }
        else if (type === 6) {
            await handleSelect("ToResponsibilityCenter", value, item);
        }
        else if (type === 7) {
            await handleSelect("TolocationCode", value, item);
        }
    }
    const [ListSourceCode, setListSourceCode] = useState([]);
    const [ListRespon, setListRespon] = useState([]);
    const [ListLocation, setListLocation] = useState([]);
    const [ListToRespon, setListToRespon] = useState([]);
    const [ListToLocation, setListToLocation] = useState([]);
    const [ListDefaultNo, setListDefaultNo] = useState([]);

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
        }

        OSc = "";
        h = await AccessData.GetListLocation(idsql, pwsql, OSc);
        if (h) {
            let l = h.value[0];
            setListLocation(l);
        }
        await GetDefaultNo();

    }

    return (
        <>
            <Modal>
                <Modal.Open
                    className="divbutonH bg-[#02c41c] hover:bg-green-600"
                    title={<FaPlus size={18} color="#fff" title="Thêm mới đơn dự trù hàng" />}
                    opens="add-row"
                ></Modal.Open>
                <Modal.Body
                    name="add-row"
                    title="Thêm mới đơn dự trù hàng"
                    closeBtn
                    titleBtn="Thêm mới"
                    typeBtn="success"
                    handleSubmit={handleSubmit}
                    handleClear={handleClear}
                    handleLoad={LoadData}
                    loadData={true}
                >
                    <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
                        <RowInput valueinput={TransferPlanningHeader.No} List={ListDefaultNo} type={0} params={{
                            type: 1, kind: 'selectwitem', mode: '', showSearch: true,
                            title: 'Số', require: " (*)", bgstyle1: 'flex flex-row flex-wrap mb-4 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full',
                            titlestyle: '', bgstyle3: 'w-3/4 max-[599px]:w-full', borderfull: '', inputstyle: ''
                        }} HandlerChange={HandlerRowInputChange} />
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
                        <RowInput valueinput={TransferPlanningHeader.TolocationCode} List={ListToLocation} type={0} params={{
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
        </>
    );
}

export default AddNewRow;
