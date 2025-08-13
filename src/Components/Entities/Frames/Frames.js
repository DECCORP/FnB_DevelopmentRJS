import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
// import { useLocation } from 'react-router-dom';
// import { GrClose } from "react-icons/gr";
import AccessData from '../../../AccessData/AccessData';
//import { debounce } from "lodash";
// import Loading2 from '../../Assets/Loading2.gif';
//import { useAppContext } from '../../../Context/AppProvider';



//IV
import WHShipmentHeader from '../../Entities/ERP/IV/WHShipmentHeader';
import WHShipmentHeader9 from '../../Entities/ERP/IV/WHShipmentHeader9';
import WHShipmentHeaderPosted from '../../Entities/ERP/IV/WHShipmentHeaderPosted';
import WHReceiptmentHeader from '../../Entities/ERP/IV/WHReceiptmentHeader';
import WHReceiptmentHeaderPosted from '../../Entities/ERP/IV/WHReceiptmentHeaderPosted';
import ItemPositiveAdjustmentHeader from '../../Entities/ERP/IV/ItemPositiveAdjustmentHeader';
import ItemNegativeAdjustmentHeader from '../../Entities/ERP/IV/ItemNegativeAdjustmentHeader';
import ItemPositiveAdjustmentHeaderPosted from '../../Entities/ERP/IV/ItemPositiveAdjustmentHeaderPosted';
import ItemNegativeAdjustmentHeaderPosted from '../../Entities/ERP/IV/ItemNegativeAdjustmentHeaderPosted';
import { Loading } from '../../Common';
import Navbar from '../../Views/Menu/Navbar';
import WHReceiptmentHeader10 from '../ERP/IV/WHReceiptmentHeader10';
import WHReceiptmentHeader10Posted from '../ERP/IV/WHReceiptmentHeader10Posted';
import ImageDisplay from './ImageDisplay';



export default function Frames(props) {
    //const location = useLocation();
    // const { id: idsql, pw: pwsql,UserID: userID } = location.state.params.tb[0];
    const params = useParams();
    const [TabAct, setTabAct] = useState('');
    //const [username, setusername] = useState('');
    //const [userpassword, setuserpassword] = useState('');
    const [paramsP] = useState(JSON.parse(localStorage.getItem("params_tb")));
    //console.log(paramsP);
    const [ScreenName, setScreenName] = useState('');
    const [ScreenCode, setScreenCode] = useState('');
    const [sessions, setSessions] = useState({
        session1: null,    
        session2: null,
    });
    //const { par } = useAppContext();
    // const [showModal, setShowModal] = useState(false);
    // const [typeModal, setTypeModal] = useState('');
    // const [typeWModal, setTypeWModal] = useState('');
    // const [titleModal, setTitleModal] = useState('');
    // const [contentModal, setContentModal] = useState('');
    // const [itemModal, setItemModal] = useState([]);
    // const OpenModal = (type, title, content, typeW, item) => {
    //     setShowModal(true);
    //     setTypeModal(type);
    //     setTitleModal(title);
    //     setContentModal(content);
    //     setTypeWModal(typeW.toLowerCase());
    //     setItemModal(item);
    // }
    // const CloseModal = () => {
    //     setShowModal(false);
    //     setTypeModal('');
    //     setTitleModal('');
    //     setContentModal('');
    //     setTypeWModal('');
    //     setItemModal([]);
    // }
    // const ReturnModal = () => {
    //     if (typeModal === 0) {
    //         return (
    //             <div className="modaldiv3">
    //                 <div className={`headerModal0 ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (null)))}`}>
    //                     <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
    //                     <button className="btnCloseModal"
    //                         onClick={() => CloseModal()}> <GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
    //                     </button>
    //                 </div>
    //                 <div className="bodyModal0">
    //                     <p className="leading-relaxed text-wrap">
    //                         {contentModal}
    //                     </p>
    //                 </div>
    //                 <div className="footerModal0">
    //                     <button className="text-red-500 background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
    //                         type="button" onClick={() => CloseModal()}>
    //                         Close
    //                     </button>
    //                 </div>
    //             </div>
    //         );
    //     }
    // }
    const GetScreenInfo = async (link) => {
        setLoading(true);
        let strSQL = `SELECT TOP 1 [Code],[Name],[Hide],[Link] FROM [SystemMenu] WHERE [Link] = N'[${link}]';  `;
        let h = await AccessData.GetDataTable(paramsP.tb[0].id, paramsP.tb[0].pw, strSQL);
        if (h) {
            let list = h.value[0];   
            if(list && list[0]){
                setScreenCode(AccessData.IsDBNULL(list[0].Code,""));
                setScreenName(AccessData.IsDBNULL(list[0].Name,""));
            }         
        }
        setLoading(false);
    }
    
    const [loading, setLoading] = useState(false);
    // const SIGNIN = async (i,p, tab) => {
    //     setLoading(true);
    //     let check = 0;
    //     let error = '';
    //     if (AccessData.IsDBNULL(i, '') === '') {
    //         check = 1;
    //         error += 'Bạn chưa nhập tài khoản???\r\n';
    //     }
    //     if (AccessData.IsDBNULL(p, '') === '') {
    //         check = 1;
    //         error += 'Bạn chưa nhập mật khẩu???\r\n';
    //     }
    //     if (check > 0) {
    //         OpenModal(0, "Login fail", error, "e", null);
    //     } else {
    //         let h = await AccessData.GetAuthentication(i, p);
    //         if (h) {
    //             let list = h.value[0];
    //             if (list === "F01") {
    //                 OpenModal(0, "Error", "Vui lòng kiểm tra lại user name đã sai????", "e", null);
    //             } else if (list === "F02") {
    //                 OpenModal(0, "Error", "Vui lòng kiểm tra lại password đã sai????", "e", null);
    //             } else if (list === "F03") {
    //                 OpenModal(0, "Error", "Sai tài khoản hoặc mật khẩu, vui lòng kiểm tra lại????", "e", null);
    //             } else if (list === "F04") {
    //                 OpenModal(0, "Error", "Vui lòng liên hệ quản trị kiểm tra lại người dùng", "e", null);
    //             } else {
    //                 if (list && list.length > 0) {
    //                     let act = parseInt(list[0].Active);
    //                     if (act === 104) {
    //                         OpenModal(0, "Login fail", "104. Your id " + i + " isn't active???. You need contact administrator.\r\n", "e", null);
    //                     } else {
    //                         (async () => {
    //                             let h3 = await AccessData.GetMenuUser(list[0].id,list[0].pw,list[0].UserID);
    //                             let rol = h3.value[0];
    //                             let par = ({ text: 'Home page', tb: list, sessionlog: '', UserRoles: rol, syscolor: null });
    //                             setParamsP(par);
    //                             setTabAct(tab);
    //                         })();
    //                     }
    //                 }
    //             }
    //         }
    //     }
    //     setLoading(false);
    // }
    useEffect(() => {
        (async () => {
            if(params.session1){
                let session1 = AccessData.IsDBNULL(params.session1, ''); 
                setTabAct(session1);
                await GetScreenInfo(session1);
            }
            if(params.session2){
                setSessions((pre) => ({
                    ...pre,
                    session2: params.session2
                }));
            }
            // let session2 = AccessData.IsDBNULL(params.session2, ''); 
            // let session3 = AccessData.IsDBNULL(params.session3, '');
            //setusername(session2);
            //setuserpassword(session3);
            //await SIGNIN(session2,session3,session1);
            //let session4 = AccessData.IsDBNULL(params.session4, '');             
            //await GetListNotification();
        })();
    }, []);
    return (
        <section className='h-full w-full md:bg-top bg-center'>
            <Navbar {...props} data={paramsP} type={1} />
            <>
                {TabAct === 'ImageDisplay' ? (<ImageDisplay sessions={sessions} data={paramsP} scrname={ScreenName} codemenu={ScreenCode} HideHeaderPage={0} Headertype={0} />) : (null)}
                
                {TabAct === 'WHShipmentHeader' && sessions.session2 ? (<WHShipmentHeader sessions={sessions} data={paramsP} scrname={ScreenName} codemenu={ScreenCode} HideHeaderPage={0} Headertype={0} />) : (null)}
                {TabAct === 'WHShipmentHeader9' && sessions.session2 ? (<WHShipmentHeader9 sessions={sessions} data={paramsP} scrname={ScreenName} codemenu={ScreenCode} HideHeaderPage={0} Headertype={0} />) : (null)}
                {TabAct === 'WHShipmentHeaderPosted' ? (<WHShipmentHeaderPosted sessions={sessions} data={paramsP} scrname={ScreenName} codemenu={ScreenCode} HideHeaderPage={0} Headertype={0} />) : (null)}
                {TabAct === 'WHReceiptmentHeader' && sessions.session2 ? (<WHReceiptmentHeader sessions={sessions} data={paramsP} scrname={ScreenName} codemenu={ScreenCode} HideHeaderPage={0} Headertype={0} />) : (null)}
                {TabAct === 'WHReceiptmentHeaderPosted' ? (<WHReceiptmentHeaderPosted sessions={sessions} data={paramsP} scrname={ScreenName} codemenu={ScreenCode} HideHeaderPage={0} Headertype={0} />) : (null)}
                {TabAct === 'WHReceiptmentHeader10' && sessions.session2 ? (<WHReceiptmentHeader10 sessions={sessions} data={paramsP} scrname={ScreenName} codemenu={ScreenCode} HideHeaderPage={0} Headertype={0} />) : (null)}
                {TabAct === 'WHReceiptmentHeader10Posted' && sessions.session2 ? (<WHReceiptmentHeader10Posted sessions={sessions} data={paramsP} scrname={ScreenName} codemenu={ScreenCode} HideHeaderPage={0} Headertype={0} />) : (null)}
                {TabAct === 'ItemPositiveAdjustmentHeader' ? (<ItemPositiveAdjustmentHeader sessions={sessions} data={paramsP} scrname={ScreenName} codemenu={ScreenCode} HideHeaderPage={0} Headertype={0} />) : (null)}
                {TabAct === 'ItemNegativeAdjustmentHeader' ? (<ItemNegativeAdjustmentHeader sessions={sessions} data={paramsP} scrname={ScreenName} codemenu={ScreenCode} HideHeaderPage={0} Headertype={0} />) : (null)}
                {TabAct === 'ItemPositiveAdjustmentHeaderPosted' ? (<ItemPositiveAdjustmentHeaderPosted sessions={sessions} data={paramsP} scrname={ScreenName} codemenu={ScreenCode} HideHeaderPage={0} Headertype={0} />) : (null)}
                {TabAct === 'ItemNegativeAdjustmentHeaderPosted' ? (<ItemNegativeAdjustmentHeaderPosted sessions={sessions} data={paramsP} scrname={ScreenName} codemenu={ScreenCode} HideHeaderPage={0} Headertype={0} />) : (null)}
                
            </>
            {/* {showModal === true ? (
                <>
                    <div className="modal">
                        <div className="modaldiv2">
                            {ReturnModal()}
                        </div>
                    </div>
                    <div className="opacity-90 fixed inset-0 z-40 bg-black"></div>
                </>
            ) : (null)} */}
            {loading === true ? (
                <Loading />
            ) : (null)}
        </section>
    );
}

