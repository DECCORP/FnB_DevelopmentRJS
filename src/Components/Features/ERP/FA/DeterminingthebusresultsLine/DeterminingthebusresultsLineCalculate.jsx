import { useAppContext } from "../../../../../Context/AppProvider";
import AccessData from "../../../../../AccessData/AccessData";
import { useLocation } from "react-router-dom";
import { SlCalculator } from "react-icons/sl";
import { debounce } from "lodash";
import moment from "moment";
function DeterminingthebusresultsLineCalculate({
    GetListDef,
    PageF,
    Filters,
}) {
    const location = useLocation();
    const { setLoading, setNotic } = useAppContext();
    const {
        id: idsql,
        pw: pwsql,
        UserID:UserID,
    } = location.state.params.tb[0];
    const handleSubmit = async () => {
        setLoading(true);
        let message = '';
        let result = '';
        if(!Filters || Filters.FFDate === ""){
            result = 'error';
            message = 'Lỗi chưa chọn ngày thực hiện';
        }
        if(result !== ""){
            setNotic({
                result: result,
                message: message,
            });
            setLoading(false);
            return;
        }
        else{
            let code = "";
            let ms = "";
            let h = await AccessData.APICQMBusResult(idsql, pwsql, moment(Filters.FFFromDate).format("YYYY-MM-DD"), moment(Filters.FFDate).format("YYYY-MM-DD"), UserID);
            if (h) {
                code = h.code[0];
                ms = h.message[0];
            }
            if (code === 100 || code === 200) {
                await GetListDef(PageF);
                setNotic({
                    result: "success",
                    message: `Kết chuyển thành công`,
                });
                setLoading(false);
                return { status: "success" };
            } else {
                setNotic({
                    result: "error",
                    message: ms,
                });
                setLoading(false);
            }
        }
        setLoading(false);
    }
    
    return (
        <>
            <div className='divbutonH bg-[#02c41c] hover:bg-green-600' title='Reset dữ liệu' onClick={debounce(() => { handleSubmit(); }, 500)}>
                <SlCalculator size={16} color='#fff' />
            </div>
        </>
    );
}

export default DeterminingthebusresultsLineCalculate;
