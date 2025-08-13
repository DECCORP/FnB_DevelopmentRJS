import { useState } from "react";
import { useLocation } from "react-router-dom";
import { useAppContext } from "../../../../../Context/AppProvider";
import { RiEdit2Line } from "react-icons/ri";
import AccessData from "../../../../../AccessData/AccessData";
import { Input, Label, Modal } from "../../../../Common";
import { InputContainer } from "../../../../Container";
//import Notic from "../../Common/Notic";

function GifGroupUpdateRow({
    itemSelect,
    ReloadDataSelected,
    listDef,
    GetListDef,
    PageF,
}) {
    const location = useLocation();
    const { setLoading, setNotic } = useAppContext();
    const {
        id: idsql,
        pw: pwsql,
    } = location.state.params.tb[0];
    const handleChange = (e) => {
        const { name, value } = e.target;
        setTBGifGroup((pre) => ({
            ...pre,
            [name]: value,
        }));
    };

    const [tbGifGroup, setTBGifGroup] = useState(itemSelect);

    const handleClearGifGroup = () => {
        setTBGifGroup(itemSelect);
    };

    const handleSubmit = async () => {
        setLoading(true);
        let message = '';
        let result = '';
        const CodePattern = /^[A-Za-z0-9]+$/;
        if (!itemSelect || itemSelect.RowID < 1) {
            result = "Error";
            message += "Bạn chưa nhập dữ liệu để cập nhật!!!.\r\n";
        } 
        else if (tbGifGroup.Code.length < 1) {
            result = "Error";
            message += "Bạn chưa nhập Mã!!!.\r\n";
        }
        else if (!CodePattern.test(tbGifGroup.Code)) {
            result = "Error";
            message += "Mã chỉ được nhập các ký tự [A-z 0-9]!!!.\r\n";
        }

        else if (tbGifGroup.Description.length < 1) {
            result = "Error";
            message += "Bạn chưa nhập tên!!!.\r\n";
        }
        else if (tbGifGroup.Description.length > 150) {
            result = "Error";
            message += "Bạn đã nhập tên vượt 150 ký tự cho phép!!!.\r\n";

        }
        else {
            let CheckResult = listDef.filter((item) => {
                return item.Code === tbGifGroup.Code && item.RowID !== tbGifGroup.RowID;
            });
            if (CheckResult.length > 0) {
                result = "Error";
                message += "Mã " + tbGifGroup.Code + " đã tồn tại!!!.\r\n ";
            }
        }
        if (result) {
            setLoading(false);
            setNotic({
                result: result,
                message: message
            });
            return
        }
        else {
            let code = tbGifGroup.Code;
            let strSql = `UPDATE [Gif Group] set [Description]=N'${tbGifGroup.Description}' WHERE [RowID] = ${tbGifGroup.RowID} AND [Code] = N'${tbGifGroup.Code}';`;
            let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
            if (pC.value[0].toString() === "success") {
                await GetListDef(PageF);
                await ReloadDataSelected(code);
                handleClearGifGroup();
                setNotic({
                    result: "success",
                    message: `Bạn đã cập nhật ${tbGifGroup.Code.toString()} thành công!!!`,
                });
                setLoading(false);
                return { status: "success" };
            } else {
                setNotic({
                    result: "Error",
                    message: `Lỗi không thể cập nhật??? ${pC.value[0].toString()}`,
                });
                setLoading(false);
            }
        }
    };
    const LoadData = async () => {
        setTBGifGroup(itemSelect);
    }

    return (
        <>
            <Modal>
                <Modal.Open
                    className="divbutonH bg-orange-300 hover:bg-orange-400"
                    title={<RiEdit2Line size={18} color="#fff" title="Cập nhật dữ liệu" />}
                    opens="edit-row"
                />
                <Modal.Body
                    name="edit-row"
                    title={"Cập nhật dữ liệu nhóm quà tặng #" + tbGifGroup.Code}
                    //closeBtn
                    titleBtn="Cập nhật"
                    typeBtn="update"
                    handleSubmit={handleSubmit}
                    handleClear={handleClearGifGroup}
                    handleLoad={LoadData}
                    loadData={true}
                >
                    <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Code: " required />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="Code"
                                    name="Code"
                                    value={tbGifGroup.Code}
                                    onChange={handleChange}
                                    readOnly
                                />
                            </div>
                        </InputContainer>
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Description: " required />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="Description"
                                    name="Description"
                                    value={tbGifGroup.Description}
                                    onChange={handleChange}
                                />
                            </div>
                        </InputContainer>
                    </div>
                </Modal.Body>
            </Modal>
        </>
    );
}

export default GifGroupUpdateRow;
