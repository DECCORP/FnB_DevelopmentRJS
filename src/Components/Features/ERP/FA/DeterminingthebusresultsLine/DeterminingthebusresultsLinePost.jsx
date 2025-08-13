import { useLocation } from "react-router-dom";
import { useAppContext } from "../../../../../Context/AppProvider";
import AccessData from "../../../../../AccessData/AccessData";
import { debounce } from "lodash";
import { BsFillFileEarmarkPostFill } from "react-icons/bs";
import moment from "moment";

function DeterminingthebusresultsLinePost({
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
            let h = await AccessData.APICQMPostBusResult(idsql, pwsql, moment(Filters.FFFromDate).format("YYYY-MM-DD"), moment(Filters.FFDate).format("YYYY-MM-DD"), UserID);
            if (h) {
                code = h.code[0];
                ms = h.message[0];
            }
            if (code === 100 || code === 200) {
                await GetListDef(PageF);
                setNotic({
                    result: "success",
                    message: `Ghi sổ kết chuyển thành công`,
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
            <div className='divbutonH bg-blue-700 hover:bg-blue-800' title='Ghi sổ kết chuyển kết quả SX KD' onClick={debounce(() => { handleSubmit(); }, 500)}>
                <BsFillFileEarmarkPostFill size={16} color='#fff' />
            </div>
        </>
    );
}

export default DeterminingthebusresultsLinePost;
