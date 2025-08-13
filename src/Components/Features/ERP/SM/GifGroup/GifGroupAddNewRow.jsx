import { useState } from "react";
import { Input, Label, Modal } from "../../../../Common";
import { InputContainer } from "../../../../Container";
import { useAppContext } from "../../../../../Context/AppProvider";
import AccessData from "../../../../../AccessData/AccessData";
import { useLocation } from "react-router-dom";
import { FaPlus } from "react-icons/fa6";
function GifGroupAddNewRow({
    ReloadDataSelected,
    listDef,
    GetListDef,
    PageF,
}) {
    //const [customer, setCustomer] = useState(initCustomer);
    const location = useLocation();
    const { setLoading, setNotic } = useAppContext();
    const {
        id: idsql,
        pw: pwsql,
    } = location.state.params.tb[0];
    const initGifGroup = {
        Code: '',
        Description: ''
    }
    const handleChange = (e) => {
        const { name, value } = e.target;
        setTBGifGroup((pre) => ({
            ...pre,
            [name]: value,
        }));
    };
    
    const [tbGifGroup, setTBGifGroup] = useState(initGifGroup);

    const handleClearGifGroup = () => {
        setTBGifGroup(initGifGroup);
    };

    const handleSubmit = async () => {
        setLoading(true);
        let message = '';
        let result = '';
        const CodePattern = /^[A-Za-z0-9]+$/;
        if (tbGifGroup.Code.length < 1) {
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
                return item.Code === tbGifGroup.Code;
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
            let code = tbGifGroup.Code.toString().toUpperCase();
            let strSql = `INSERT INTO [Gif Group]([Code],[Description],[Blocked]) VALUES (N'${code}',N'${tbGifGroup.Description}',0);`;
            let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
            if (pC.value[0].toString() === "success") {
                await GetListDef(PageF);
                await ReloadDataSelected(code);
                handleClearGifGroup();
                setNotic({
                    result: "success",
                    message: `Bạn đã thêm mới ${tbGifGroup.Code.toString()} thành công!!!`,
                });
                setLoading(false);
                return { status: "success" };
            } else {
                setNotic({
                    result: "Error",
                    message: `Lỗi không thể thêm mới??? ${pC.value[0].toString()}`,
                });
                setLoading(false);
            }
        }
    };

    return (
        <>
            <Modal>
                <Modal.Open
                    className="divbutonH bg-[#02c41c] hover:bg-green-600"
                    title={<FaPlus size={18} color="#fff" title="Thêm mới dữ liệu" />}
                    opens="add-row"
                ></Modal.Open>
                <Modal.Body
                    name="add-row"
                    title="Thêm mới dữ liệu"
                    //closeBtn
                    titleBtn="Thêm mới"
                    typeBtn="success"
                    handleSubmit={handleSubmit}
                    handleClear={handleClearGifGroup}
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
                                />
                            </div>
                        </InputContainer>
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Description: " required/>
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

export default GifGroupAddNewRow;
