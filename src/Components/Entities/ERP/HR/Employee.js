import { useEffect, useState } from 'react';
// import * as Icons from "react-icons/bs";
// import * as IconsFa from "react-icons/fa6";
// import * as IconsMd from "react-icons/md";
// import * as IconsRi from "react-icons/ri";
// import * as IconsTi from "react-icons/tfi";
import { GrClose } from "react-icons/gr";
import { IoIosTrash } from "react-icons/io";
import AccessData from '../../../../AccessData/AccessData';
import moment from 'moment';
import { debounce } from 'lodash';
// import Loading2 from '../Assets/Loading2.gif';
import { DivInput, DivSelect } from '../../../Features/DivComponent/DivComponent';
import Pagination from '../../../Views/Pagination/Pagination';
import RowInput from '../../../Views/RowInput/RowInput';
import HeaderPage from '../../../Views/Menu/HeaderPage';
import { Loading } from '../../../Common';
import InputSearchList from '../../../Views/RowInput/InputSearchList';
import { MdOutlineCheckBox, MdOutlineCheckBoxOutlineBlank } from 'react-icons/md';
import { BsArrowClockwise, BsSearch } from 'react-icons/bs';
import { FaPlus } from 'react-icons/fa6';
import { RiEdit2Line } from 'react-icons/ri';
import { TfiFilter } from 'react-icons/tfi';
import { TableAutomatic } from '../../../Common/TableAutomatic';

export default function Employee(props) {
    const codemenu = props.codemenu;
    const scrname = props.scrname;
    const [UserRoles] = useState(props.data.UserRoles);
    const [MenuRoles, setMenuRoles] = useState([]);
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    const [PageRecord] = useState(props.data.tb[0].PageRecord);
    const [userID] = useState(props.data.tb[0].UserID);
    let pno = 0;
    const TBHeader = "Employee";
    //const [UserRoles] = useState(props.data.UserRoles);
    // const [userPWD] = useState(props.data.tb[0].MasterTable9);
    // const [FolderUploaded] = useState(props.data.tb[0].FolderUploaded);
    // const [URLDownload] = useState(props.data.tb[0].URLDownload);
    // const [URLUploadFile] = useState(props.data.tb[0].PathFTPUpload);
    // const [PathFTPUpload] = useState(props.data.tb[0].PathFTPUpload);
    // const [URLUploadMultiFile] = useState(props.data.tb[0].URLUploadMultiFile);
    // const [ServiceRespCtrFilter] = useState(props.data.tb[0].PathFTPUpload);
    // const [DefaultTicket] = useState(props.data.tb[0].DefaultTicket);
    // const [TicketFileUpload] = useState(props.data.tb[0].TicketFileUpload);
    // const [Employee] = useState(props.data.tb[0].EmployeeNo);
    // const [srcOrder] = useState(props.data.tb[0].SourceCode);
    // const [resOrder] = useState(props.data.tb[0].ResponsibilityCenter);
    // const [userRole] = useState(props.data.tb[0].UserID+ "|" + props.data.tb[0].Role);
    // const [Adminstrator] = useState(props.data.tb[0].Adminstrator);
    // const [sessionlog] = useState(props.data.tb[0].sessionlog);
    // const [SRT] = useState(props.data.tb[0].SystemRequestTime);
    // const [SRL] = useState(props.data.tb[0].SystemRequestLogin);
    // const [URLAPI] = useState(AccessData.getURLAPI());
    // const [locationOrder] = useState(props.data.tb[0].LocationCode);
    //const [employeeName] = useState(props.data.tb[0].empName);
    // const [PathCopyFrom] = useState(props.data.tb[0].MobilePathCopyFrom);
    // const [PathCopyTo] = useState(props.data.tb[0].MobilePathCopyTo);
    // const [PathUpload] = useState(props.data.tb[0].MobilePathUpload);
    // const [PathExport] = useState(props.data.tb[0].MobilePathExport); 
    const [Tabview] = useState('g');
    const [showModal, setShowModal] = useState(false);
    const [typeModal, setTypeModal] = useState('');
    const [typeWModal, setTypeWModal] = useState('');
    const [titleModal, setTitleModal] = useState('');
    const [contentModal, setContentModal] = useState('');
    //const [SOLColumn, setSOLColumn] = useState([])

    const OpenModal = (type, title, content, typeW, item) => {
        setShowModal(true);
        setTypeModal(type);
        setTitleModal(title);
        setContentModal(content);
        setTypeWModal(typeW.toLowerCase());
        if (type === 1) {
            // setName("");
            // setFirstName("");
            // setLastName("");
            // setSex("0");
            // setBirthDate(moment(new Date()).format('yyyy-MM-DD'));
            // setMaritalstatus("0");
            // setJobTitle("");
            // setNo3("0");
            // setEducationLevel("");
            // setQualificationCode("");
            // setQualificationLevel("");
            // setDepartment("");
            // setAddress("");
            // setAddress2("");
            // setPlaceofBirth("");
            // setNativeOfPlace("");
            // setRace("");
            // setReligion("");
            // setPhoneNo("");
            // setMobilePhoneNo("");
            // setEMail("");
            // setWorkingDate(moment(new Date()).format('yyyy-MM-DD'));
            // setEmploymentDate(moment(new Date()).format('yyyy-MM-DD'));
            // setCategory("");
            // setIDCardNo("");
            // setPlaceofIssue("");
            // setDateofIssue(moment(new Date()).format('yyyy-MM-DD'));
            // setSocialInsuranceNo("");
            // setSocialInsuranceDate(moment(new Date()).format('yyyy-MM-DD'));
            // setIncometaxCode("");
            // setHospital("");
            // setBloodID("");
            // setHeight(0);
            // setWeight(0);
            // setHealthID("");
            // setHome("");
            // setForeignLanguage("");
            // setOtherQualifications("");
            // setPolitic("0");
            // setNation("");
            // setDefaultBankAccount("");
            // setDefaultBankName("");
            // setSourceCode("");
            // setResponsibilityCenter("");
            // setBlocked(0);
            // setStatus();
            setTBEmployee(initEmployee);
            //setRowID(0);
            (async () => {
                await GetListSex();
                // await GetListMaritalstatus();
                await GetListJobTitle();
                // await GetListNo3();
                // await GetListEducationLevel();
                // await GetListQualificationCode();
                // await GetListQualificationLevel();
                await GetListDepartment();
                // await GetListPlaceofBirth();
                // await GetListRace();
                // await GetListReligion();
                await GetListCategory();
                await GetListPlaceofIssue();
                await GetListSocialInsuranceNo();
                // await GetListBlood();
                // await GetListHealthID();
                // await GetListHome();
                // await GetListLanguage();
                // await GetListPolitic();
                //await GetListHospital();
                await GetListSourceCode();
                await GetListResponsibility(AccessData.IsDBNULL(SourceCode, null));
                //setNo(await AccessData.GenerateOrderNo(idsql, pwsql, "employee", ""));

            })();
        } else if (type === 2 || type === 22) {

            setTBEmployee(item);

            // setNo(AccessData.IsDBNULL(item.No, ""));
            //setName(AccessData.IsDBNULL(item.Name, ""));
            // setFirstName(AccessData.IsDBNULL(item.FirstName, ""));
            // setLastName(AccessData.IsDBNULL(item.LastName, ""));
            // setSex(AccessData.IsDBNULL(item.Sex.toString(), 0));
            // setBirthDate(moment(item.BirthDate).format('yyyy-MM-DD'));
            // setMaritalstatus(AccessData.IsDBNULL(item.Maritalstatus.toString(), ""));
            // setJobTitle(AccessData.IsDBNULL(item.JobTitle, ""));
            // setNo3(AccessData.IsDBNULL(item.No3.toString(), ""));
            // setEducationLevel(AccessData.IsDBNULL(item.EducationLevel, ""));
            // setQualificationCode(AccessData.IsDBNULL(item.QualificationCode, ""));
            // setQualificationLevel(AccessData.IsDBNULL(item.QualificationLevel, ""));
            // setDepartment(AccessData.IsDBNULL(item.Department, ""));
            // setAddress(AccessData.IsDBNULL(item.Address, ""));
            // setAddress2(AccessData.IsDBNULL(item.Address2, ""));
            // setPlaceofBirth(AccessData.IsDBNULL(item.PlaceofBirth, ""));
            // setNativeOfPlace(AccessData.IsDBNULL(item.NativeOfPlace, ""));
            // setRace(AccessData.IsDBNULL(item.Race, ""));
            // setReligion(AccessData.IsDBNULL(item.Religion, ""));
            // setPhoneNo(AccessData.IsDBNULL(item.PhoneNo, ""));
            // setMobilePhoneNo(AccessData.IsDBNULL(item.MobilePhoneNo, ""));
            // setEMail(AccessData.IsDBNULL(item.EMail, ""));
            // setWorkingDate(moment(item.WorkingDate).format('yyyy-MM-DD'));
            // setEmploymentDate(moment(item.EmploymentDate).format('yyyy-MM-DD'));
            // setCategory(AccessData.IsDBNULL(item.Category, ""));
            // setIDCardNo(AccessData.IsDBNULL(item.IDCardNo, ""));
            // setPlaceofIssue(AccessData.IsDBNULL(item.PlaceofIssue, ""));
            // setDateofIssue(moment(item.DateofIssue).format('yyyy-MM-DD'));
            // setSocialInsuranceNo(AccessData.IsDBNULL(item.SocialInsuranceNo, ""));
            // setSocialInsuranceDate(moment(item.SocialInsuranceDate).format('yyyy-MM-DD'));
            // setIncometaxCode(item.IncometaxCode);
            // setHospital(AccessData.IsDBNULL(item.Hospital, ""));
            // setBloodID(AccessData.IsDBNULL(item.BloodID, ""));
            // setHeight(item.Height);
            // setWeight(item.Weight);
            // setHealthID(item.HealthID < 1 ? "" : AccessData.IsDBNULL(item.HealthID.toString(), ""));
            // setHome(AccessData.IsDBNULL(item.Home.toString(), ""));
            // setForeignLanguage(AccessData.IsDBNULL(item.ForeignLanguage, ""));
            // setOtherQualifications(AccessData.IsDBNULL(item.OtherQualifications, ""));
            // setPolitic(AccessData.IsDBNULL(item.Politic.toString(), ""));
            // setNation(AccessData.IsDBNULL(item.Nation, ""));
            // setDefaultBankAccount(item.DefaultBankAccount);
            // setDefaultBankName(item.DefaultBankName);
            // setSourceCode(AccessData.IsDBNULL(item.SourceCode, ""));
            // setResponsibilityCenter(AccessData.IsDBNULL(item.ResponsibilityCenter, ""));
            // setStatus(item.Status);
            // setBlocked(item.Blocked);
            // setRowID(AccessData.IsDBNULL(item.RowID, 0));
            (async () => {
                await GetListSex();
                // await GetListMaritalstatus();
                await GetListJobTitle();
                // await GetListNo3();
                // await GetListEducationLevel();
                // await GetListQualificationCode();
                // await GetListQualificationLevel();
                await GetListDepartment();
                // await GetListPlaceofBirth();
                // await GetListRace();
                // await GetListReligion();
                await GetListCategory();
                await GetListPlaceofIssue();
                await GetListSocialInsuranceNo();
                // await GetListBlood();
                // await GetListHealthID();
                // await GetListHome();
                // await GetListLanguage();
                // await GetListPolitic();
                //await GetListHospital();
                await GetListSourceCode();
                await GetListResponsibility(AccessData.IsDBNULL(item.SourceCode, null));

            })();
        }
        else if (type === 500) {

            (async () => {

                await GetListFFDepartment();

            })();
        }
    }
    const CloseModal = () => {
        setShowModal(false);
        setTypeModal('');
        setTitleModal('');
        setContentModal('');
        setTypeWModal('');
    }
    const ReturnModal = () => {
        if (typeModal === 0) {
            return (
                <div className="modaldiv3">
                    <div className={`headerModal0 ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (null)))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => CloseModal()}> <GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="bodyModal0">
                        <p className="leading-relaxed text-wrap">
                            {contentModal}
                        </p>
                    </div>
                    <div className="footerModal0">
                        <button className="text-red-500 background-transparent font-bold uppercase px-6 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => CloseModal()}>
                            Close
                        </button>
                        {/* <button className="bg-emerald-500 text-white active:bg-emerald-600 font-bold uppercase text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => setShowModal(false)}>
                            Save Changes
                        </button> */}
                    </div>
                </div>
            );
        } else if (typeModal === 1 || typeModal === 2 || typeModal === 22) {
            return (
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (null)))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => { CloseModal(); ResetValueColumn(); }}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="relative flex min-h-12 max-h-[calc(100vh-120px)] overflow-x-auto py-3 items-center justify-start w-[900px] max-[899px]:w-full flex-wrap px-1">
                        <div className="items-center justify-center w-1/2 max-[859px]:w-full flex flex-row px-1">
                            <DivInput
                                label="Họ & Tên:"
                                checkRequire="1"
                                value={tbEmployee.Name}
                                onChange={(e) => setTBEmployee({ ...tbEmployee, Name: e.target.value })}
                                style={{ borderWidth:1,borderRadius:5 }} 
                            />
                        </div>
                        <div className="items-center justify-center w-1/2 max-[859px]:w-full flex flex-row px-1">
                            <DivInput
                                label="Tên:"
                                value={tbEmployee.FirstName}
                                onChange={(e) => setTBEmployee({ ...tbEmployee, FirstName: e.target.value })}
                                style={{ borderWidth:1,borderRadius:5 }} 
                            />
                        </div>
                        <div className="items-center justify-center w-1/2 max-[859px]:w-full flex flex-row px-1">
                            <DivInput
                                label="Họ:"
                                value={tbEmployee.LastName}
                                onChange={(e) => setTBEmployee({ ...tbEmployee, LastName: e.target.value })}
                                style={{ borderWidth:1,borderRadius:5 }} 
                            />
                        </div>
                        <div className="items-center justify-center w-1/2 max-[859px]:w-full flex flex-row px-1">
                            <DivSelect
                                checkRequire="1"
                                label="Giới tính:"
                                listOptions={listSex}
                                value={tbEmployee.Sex.toString()}
                                defaultValue={tbEmployee.Sex.toString()}
                                onChange={(value) => setTBEmployee({ ...tbEmployee, Sex: value })}
                                //style={{ borderWidth:1,borderRadius:5 }} 
                                allowClear={false}
                            />
                        </div>
                        <div className="items-center justify-center w-1/2 max-[859px]:w-full flex flex-row px-1">
                            <DivInput
                                label="Ngày sinh:"
                                value={moment(tbEmployee.BirthDate).format('yyyy-MM-DD')}
                                onChange={(e) => setTBEmployee({ ...tbEmployee, BirthDate: e.target.value })}
                                 style={{ borderWidth:1,borderRadius:5 }} 
                                type='date'
                            />
                        </div>
                        <div className="items-center justify-center w-1/2 max-[859px]:w-full flex flex-row px-1">
                            <DivSelect
                                checkRequire="1"
                                label="Chức danh:"
                                listOptions={listJobTitle}
                                value={tbEmployee.JobTitle}
                                onChange={(value) => setTBEmployee({ ...tbEmployee, JobTitle: value })}
                                //style={{ borderWidth:1,borderRadius:5 }} 
                                showSearch={true}
                            />
                        </div>
                        <div className="items-center justify-center w-1/2 max-[859px]:w-full flex flex-row px-1">
                            <DivSelect
                                checkRequire="1"
                                label="Phòng ban:"
                                listOptions={listDepartment}
                                value={tbEmployee.Department}
                                onChange={(value) => setTBEmployee({ ...tbEmployee, Department: value })}
                            //style={{ borderWidth:1,borderRadius:5 }} 
                            //showSearch={true}
                            />
                        </div>
                        <div className="items-center justify-center w-1/2 max-[859px]:w-full flex flex-row px-1">
                            <DivSelect
                                //checkRequire="1"
                                label="Chữ ký CT:"
                                listOptions={listNo3}
                                value={tbEmployee.No_3}
                                onChange={(value) => setTBEmployee({ ...tbEmployee, No3: value })}
                                //style={{ borderWidth:1,borderRadius:5 }} 
                                showSearch={true}
                            />
                        </div>
                        <div className="items-center justify-center w-1/2 max-[859px]:w-full flex flex-row px-1">
                            <DivInput
                                label="E-Mail:"
                                value={tbEmployee.EMail}
                                onChange={(e) => setTBEmployee({ ...tbEmployee, EMail: e.target.value })}
                             style={{ borderWidth:1,borderRadius:5 }} 
                            />
                        </div>
                        <div className="items-center justify-center w-1/2 max-[859px]:w-full flex flex-row px-1">
                            <DivInput
                                label="SĐT DĐ:"
                                checkRequire="1"
                                value={tbEmployee.PhoneNo}
                                onChange={(e) => setTBEmployee({ ...tbEmployee, PhoneNo: e.target.value })}
                             style={{ borderWidth:1,borderRadius:5 }} 
                            />
                        </div>
                        <div className="items-center justify-center w-1/2 max-[859px]:w-full flex flex-row px-1">
                            <DivSelect
                                label="Nhóm ĐK:"
                                checkRequire="1"
                                listOptions={listCategory}
                                value={tbEmployee.Category}
                                onChange={(value) => setTBEmployee({ ...tbEmployee, Category: value })}
                                //style={{ borderWidth:1,borderRadius:5 }} 
                                showSearch={true}
                            />
                        </div>
                        <div className="items-center justify-center w-1/2 max-[859px]:w-full flex flex-row px-1">
                            <DivInput
                                label="MST TNCN:"
                                value={tbEmployee.IncometaxCode}
                                onChange={(e) => setTBEmployee({ ...tbEmployee, IncometaxCode: e.target.value })}
                             style={{ borderWidth:1,borderRadius:5 }} 
                            />
                        </div>
                        <div className="items-center justify-center w-1/2 max-[859px]:w-full flex flex-row px-1">
                            <DivInput
                                label="CCCD/Passport:"
                                checkRequire="1"
                                value={tbEmployee.IDCardNo}
                                onChange={(e) => setTBEmployee({ ...tbEmployee, IDCardNo: e.target.value })}
                             style={{ borderWidth:1,borderRadius:5 }} 
                            />
                        </div>
                        <div className="items-center justify-center w-1/2 max-[859px]:w-full flex flex-row px-1">
                            <DivSelect
                                label="Nơi cấp:"
                                listOptions={listPlaceofIssue}
                                value={tbEmployee.PlaceofIssue}
                                onChange={(value) => setTBEmployee({ ...tbEmployee, PlaceofIssue: value })}
                                //style={{ borderWidth:1,borderRadius:5 }} 
                                showSearch={true}
                            />
                        </div>
                        <div className="items-center justify-center w-1/2 max-[859px]:w-full flex flex-row px-1">
                            <DivInput
                                label="Ngày cấp:"
                                value={moment(tbEmployee.DateofIssue).format('yyyy-MM-DD')}
                                onChange={(e) => setTBEmployee({ ...tbEmployee, DateofIssue: e.target.value })}
                                 style={{ borderWidth:1,borderRadius:5 }} 
                                type='date'
                            />
                        </div>
                        <div className="items-center justify-center w-1/2 max-[859px]:w-full flex flex-row px-1">
                            <DivSelect
                                label="Mã BHXH:"
                                listOptions={listSocialInsuranceNo}
                                value={tbEmployee.SocialInsuranceNo}
                                onChange={(value) => setTBEmployee({ ...tbEmployee, SocialInsuranceNo: value })}
                                //style={{ borderWidth:1,borderRadius:5 }} 
                                showSearch={true}
                            />
                        </div>
                        <div className="items-center justify-center w-1/2 max-[859px]:w-full flex flex-row px-1">
                            <DivInput
                                label="Ngày TG BHXH:"
                                value={moment(tbEmployee.SocialInsuranceDate).format('yyyy-MM-DD')}
                                onChange={(e) => setTBEmployee({ ...tbEmployee, SocialInsuranceDate: e.target.value })}
                                 style={{ borderWidth:1,borderRadius:5 }} 
                                type='date'
                            />
                        </div>
                        <div className="items-center justify-center w-1/2 max-[859px]:w-full flex flex-row">
                            <DivInput
                                label="Đ/c tạm trú:"
                                checkRequire="1"
                                value={tbEmployee.Address2}
                                onChange={(e) => setTBEmployee({ ...tbEmployee, Address2: e.target.value })}
                             style={{ borderWidth:1,borderRadius:5 }} 
                            />
                        </div>
                        <div className="items-center justify-center w-1/2 max-[859px]:w-full flex flex-row px-1">
                            <DivInput
                                label="Đ/c thường chú:"
                                value={tbEmployee.Address}
                                onChange={(e) => setTBEmployee({ ...tbEmployee, Address: e.target.value })}
                             style={{ borderWidth:1,borderRadius:5 }} 
                            />
                        </div>
                        <div className="items-center justify-center w-1/2 max-[859px]:w-full flex flex-row px-1">
                            <DivInput
                                label="Ngày b.đầu làm:"
                                value={moment(tbEmployee.WorkingDate).format('yyyy-MM-DD')}
                                onChange={(e) => setTBEmployee({ ...tbEmployee, WorkingDate: e.target.value })}
                                 style={{ borderWidth:1,borderRadius:5 }} 
                                type="date"
                            />
                        </div>
                        <div className="items-center justify-center w-1/2 max-[859px]:w-full flex flex-row px-1">
                            <DivInput
                                label="Ngày ký HĐLĐ:"
                                value={moment(tbEmployee.EmploymentDate).format('yyyy-MM-DD')}
                                onChange={(e) => setTBEmployee({ ...tbEmployee, EmploymentDate: e.target.value })}
                                 style={{ borderWidth:1,borderRadius:5 }} 
                                type="date"
                            />
                        </div>
                        <div className="items-center justify-center w-1/2 max-[859px]:w-full flex flex-row px-1">
                            <DivInput
                                label="Quốc tịch:"
                                value={tbEmployee.Nation}
                                onChange={(e) => setTBEmployee({ ...tbEmployee, Nation: e.target.value })}
                             style={{ borderWidth:1,borderRadius:5 }} 
                            />
                        </div>
                        <div className="items-center justify-center w-1/2 max-[859px]:w-full flex flex-row px-1">
                            <DivInput
                                label="Số TK:"
                                value={tbEmployee.DefaultBankAccount}
                                onChange={(e) => setTBEmployee({ ...tbEmployee, DefaultBankAccount: e.target.value })}
                             style={{ borderWidth:1,borderRadius:5 }} 
                            />
                        </div>
                        <div className="items-center justify-center w-1/2 max-[859px]:w-full flex flex-row px-1">
                            <DivInput
                                label="Tên ngân hàng:"
                                value={tbEmployee.DefaultBankName}
                                onChange={(e) => setTBEmployee({ ...tbEmployee, DefaultBankName: e.target.value })}
                             style={{ borderWidth:1,borderRadius:5 }} 
                            />
                        </div>
                        <div className="items-center justify-center w-1/2 max-[859px]:w-full flex flex-row px-1">
                            <DivSelect
                                label="Chi nhánh:"
                                listOptions={listSourceCode}
                                value={tbEmployee.SourceCode}
                                allowClear={true}
                                onChange={(value) => { setTBEmployee({ ...tbEmployee, SourceCode: value }); GetListResponsibility(value) }}
                                //style={{ borderWidth:1,borderRadius:5 }} 
                                showSearch={true}
                            />
                        </div>
                        <div className="items-center justify-center w-1/2 max-[859px]:w-full flex flex-row px-1">
                            <DivSelect
                                label="TTPP:"
                                listOptions={listResponsibility}
                                value={tbEmployee.ResponsibilityCenter}
                                onChange={(value) => setTBEmployee({ ...tbEmployee, ResponsibilityCenter: value })}
                                //style={{ borderWidth:1,borderRadius:5 }} 
                                allowClear={true}
                                showSearch={true}
                            />
                        </div>
                        <div className="items-center justify-center w-1/2 max-[859px]:w-full flex flex-row px-1">
                            <div className="md:flex md:items-end mb-4 w-full">
                                <div className="w-1/4 pl-2">
                                    <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">
                                        Nghỉ việc:
                                    </label>
                                </div>
                                <div className="w-3/4">
                                    {parseInt(tbEmployee.Blocked) === 1 ? (
                                        <MdOutlineCheckBox size={20} color='#07008a' className="cursor-pointer" onClick={() => { setTBEmployee({ ...tbEmployee, Blocked: 0 }); }} />
                                    ) : (
                                        <MdOutlineCheckBoxOutlineBlank size={20} color='#07008a' className="cursor-pointer" onClick={() => { setTBEmployee({ ...tbEmployee, Blocked: 1 }); }} />
                                    )}
                                </div>
                            </div>
                        </div>
                        <>
                        {/* <div className="items-center justify-center w-1/2 max-[859px]:w-full flex flex-row px-1">
                        <DivSelect
                            checkRequire="1"
                            label="T.trạng H.nhân:"
                            listOptions={listMaritalstatus}
                            value={tbEmployee.Maritalstatus.toString()}
                            defaultValue={tbEmployee.Maritalstatus.toString()}
                            onChange={(value) => setTBEmployee({ ...tbEmployee, Maritalstatus: value })}
                            //style={{ borderWidth:1,borderRadius:5 }} 
                            allowClear={false}

                        /> 
                        </div>
                        <div className="items-center justify-center w-1/2 max-[859px]:w-full flex flex-row px-1">
                        <DivSelect
                            label="C.ký c.từ:"
                            listOptions={listNo3}
                            value={tbEmployee.No3.toString()}
                            onChange={(value) => setTBEmployee({ ...tbEmployee, No3: value })}
                            //style={{ borderWidth:1,borderRadius:5 }} 
                        />
                        </div> 
                        <div className="items-center justify-center w-1/2 max-[859px]:w-full flex flex-row px-1">
                        <DivSelect
                            label="T.Độ học vấn:"
                            listOptions={listEducationLevel}
                            value={tbEmployee.EducationLevel}
                            onChange={(value) => setTBEmployee({ ...tbEmployee, EducationLevel: value })}
                            //style={{ borderWidth:1,borderRadius:5 }} 
                        />
                        </div> 
                        <div className="items-center justify-center w-1/2 max-[859px]:w-full flex flex-row px-1">
                        <DivSelect
                            label="Chuyên môn:"
                            listOptions={listQualificationCode}
                            value={tbEmployee.QualificationCode}
                            onChange={(value) => setTBEmployee({ ...tbEmployee, QualificationCode: value })}
                            //style={{ borderWidth:1,borderRadius:5 }} 
                        />
                        </div> 
                        <div className="items-center justify-center w-1/2 max-[859px]:w-full flex flex-row px-1">
                        <DivSelect
                            label="T.Độ chuyên môn:"
                            listOptions={listQualificationLevel}
                            value={tbEmployee.QualificationLevel}
                            onChange={(value) => setTBEmployee({ ...tbEmployee, QualificationLevel: value })}
                            //style={{ borderWidth:1,borderRadius:5 }} 
                        />
                        </div>  
                        <div className="items-center justify-center w-1/2 max-[859px]:w-full flex flex-row px-1">
                        <DivSelect
                            label="Nơi sinh:"
                            listOptions={listPlaceofBirth}
                            value={tbEmployee.PlaceofBirth}
                            onChange={(value) => setTBEmployee({ ...tbEmployee, PlaceofBirth: value })}
                            //style={{ borderWidth:1,borderRadius:5 }} 
                            showSearch={true}
                        />
                        </div>
                        <div className="items-center justify-center w-1/2 max-[859px]:w-full flex flex-row px-1">
                        <DivSelect
                            label="Nguyên quán:"
                            listOptions={listPlaceofBirth}
                            value={tbEmployee.NativeOfPlace}
                            onChange={(value) => setTBEmployee({ ...tbEmployee, NativeOfPlace: value })}
                            //style={{ borderWidth:1,borderRadius:5 }} 
                            showSearch={true}
                        />
                        </div>
                        <div className="items-center justify-center w-1/2 max-[859px]:w-full flex flex-row px-1">
                        <DivSelect
                            label="Dân tộc:"
                            listOptions={listRace}
                            value={tbEmployee.Race}
                            onChange={(value) => setTBEmployee({ ...tbEmployee, Race: value })}
                            //style={{ borderWidth:1,borderRadius:5 }} 
                            showSearch={true}
                        />
                        </div>
                        <div className="items-center justify-center w-1/2 max-[859px]:w-full flex flex-row px-1">
                        <DivSelect
                            label="Tôn giáo:"
                            listOptions={listReligion}
                            value={tbEmployee.Religion}
                            onChange={(value) => setTBEmployee({ ...tbEmployee, Religion: value })}
                            //style={{ borderWidth:1,borderRadius:5 }} 
                            showSearch={true}
                        />
                        </div>
                        <div className="items-center justify-center w-1/2 max-[859px]:w-full flex flex-row px-1">
                        <DivInput
                            label="Điện thoại:"
                            value={tbEmployee.MobilePhoneNo}
                            onChange={(e) => setTBEmployee({ ...tbEmployee, MobilePhoneNo: e.target.value })}
                             style={{ borderWidth:1,borderRadius:5 }} 
                        /> 
                        </div>   
                        <div className="items-center justify-center w-1/2 max-[859px]:w-full flex flex-row px-1">
                        <DivSelect
                            label="Bệnh viện:"
                            listOptions={listHospital}
                            value={tbEmployee.Hospital}
                            onChange={(value) => setTBEmployee({ ...tbEmployee, Hospital: value })}
                            //style={{ borderWidth:1,borderRadius:5 }} 
                            showSearch={true}
                        />
                        </div>
                        <div className="items-center justify-center w-1/2 max-[859px]:w-full flex flex-row px-1">
                        <DivSelect
                            label="Nhóm máu:"
                            listOptions={listBlood}
                            value={tbEmployee.BloodID}
                            onChange={(value) => setTBEmployee({ ...tbEmployee, BloodID: value })}
                            //style={{ borderWidth:1,borderRadius:5 }} 
                            showSearch={true}
                        />
                        </div>
                        <div className="items-center justify-center w-1/2 max-[859px]:w-full flex flex-row px-1">
                        <DivInput
                            label="Chiều cao:"
                            value={tbEmployee.Height}
                            onChange={(e) => setTBEmployee({ ...tbEmployee, Height: e.target.value })}
                             style={{ borderWidth:1,borderRadius:5 }} 
                            type='number'
                            className="text-right"
                        />
                        </div>
                        <div className="items-center justify-center w-1/2 max-[859px]:w-full flex flex-row px-1">
                        <DivInput
                            label="Cân nặng:"
                            value={tbEmployee.Weight}
                            onChange={(e) => setTBEmployee({ ...tbEmployee, Weight: e.target.value })}
                             style={{ borderWidth:1,borderRadius:5 }} 
                            type='number'
                            className="text-right"
                        />
                        </div>
                        <div className="items-center justify-center w-1/2 max-[859px]:w-full flex flex-row px-1">
                        <DivSelect
                            label="Loại sức khỏe:"
                            listOptions={listHealthID}
                            value={tbEmployee.HealthID}
                            onChange={(value) => setTBEmployee({ ...tbEmployee, HealthID: value })}
                            //style={{ borderWidth:1,borderRadius:5 }} 
                        />
                        </div>
                        <div className="items-center justify-center w-1/2 max-[859px]:w-full flex flex-row px-1">
                        <DivSelect
                            label="Nhà ở:"
                            listOptions={listHome}
                            value={tbEmployee.Home}
                            onChange={(value) => setTBEmployee({ ...tbEmployee, Home: value })}
                            //style={{ borderWidth:1,borderRadius:5 }} 
                        />
                        </div>
                        <div className="items-center justify-center w-1/2 max-[859px]:w-full flex flex-row px-1">
                        <DivSelect
                            label="Ngoại ngữ:"
                            listOptions={listLanguage}
                            value={tbEmployee.ForeignLanguage}
                            onChange={(value) => setTBEmployee({ ...tbEmployee, ForeignLanguage: value })}
                            //style={{ borderWidth:1,borderRadius:5 }} 
                        />
                        </div>
                        <div className="items-center justify-center w-1/2 max-[859px]:w-full flex flex-row px-1">
                        <DivInput
                            label="Bằng cấp khác:"
                            value={tbEmployee.OtherQualifications}
                            onChange={(e) => setTBEmployee({ ...tbEmployee, OtherQualifications: e.target.value })}
                             style={{ borderWidth:1,borderRadius:5 }} 
                        />
                        </div>
                        <div className="items-center justify-center w-1/2 max-[859px]:w-full flex flex-row px-1">
                        <DivSelect
                            label="T.Độ LLCT:"
                            listOptions={listPolitic}
                            value={tbEmployee.Politic.toString()}
                            onChange={(value) => setTBEmployee({ ...tbEmployee, Politic: value })}
                            //style={{ borderWidth:1,borderRadius:5 }} 
                        />
                        </div>
                        
                        */}
                        </>                      

                    </div>
                    <div className="footerModal">
                        {parseInt(tbEmployee.RowID) < 1 && pno.toString().length > 0 && tbEmployee.Name.toString().length > 0 && typeModal === 1 ? (
                            <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={debounce(() => { AddNewRow(); }, 500)}>
                                Thêm mới
                            </button>
                        ) : (null)}
                        {parseInt(tbEmployee.RowID) > 0 && tbEmployee.No.toString().length > 0 && tbEmployee.Name.toString().length > 0 && typeModal === 2 ? (
                            <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={debounce(() => { UpdateRow(); }, 500)}>
                                Cập nhật
                            </button>
                        ) : (null)}
                        {/* <button className="flex bg-[#f56f3f] text-white hover:bg-[#f56f3f] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => { CloseModal(); ResetValueColumn(); }}>
                            Hủy bỏ
                        </button> */}
                    </div>
                </div>
            );
        } else if (typeModal === 104) {
            return (
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (null)))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => { CloseModal(); ResetValueColumn(); }}> <GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="bodyModal">
                        <p className="leading-relaxed text-wrap">
                            {contentModal}
                        </p>
                    </div>
                    <div className="footerModal">
                        <button className="text-[#3953bb] background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={debounce(() => { Delete() }, 500)}>
                            Yes
                        </button>
                        <button className="text-[#3953bb] background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => { CloseModal(); ResetValueColumn(); }}>
                            No
                        </button>
                    </div>
                </div>
            );
        }



        else if (typeModal === 500) {//Form filter
            return (
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (null)))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => CloseModal()}> <GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="bodyModal2 flex flexjustify-center items-center  max-w-2xl md:w-screen flex-wrap">
                        <div className="flex items-center mb-2 w-1/2 max-[600px]:w-full">
                            <RowInput valueinput={FFDepartmentCode} List={listFFDepartment} type={0} params={{
                                readOnly: false,showSearch:true, allowClear: true, type: 100, kind: "select", id: "FFRowInput01", mode: "",
                                title: "Phòng ban", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "", titlestyle: "", bgstyle3: "", borderfull: "", inputstyle: ""
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className="flex items-center mb-2 w-1/2 max-[600px]:w-full">
                            <RowInput valueinput={FFStatus} List={listStatus} type={0} params={{
                                readOnly: false,showSearch:true, allowClear: false, type: 101, kind: "select", id: "FFRowInput02", mode: "",
                                title: "Trạng thái", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "", titlestyle: "", bgstyle3: "", borderfull: "", inputstyle: ""
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className="flex items-center mb-2 w-1/2 max-[600px]:w-full">
                            <RowInput valueinput={FFOff} List={listOff} type={0} params={{
                                readOnly: false,showSearch:true, allowClear: false, type: 102, kind: "select", id: "FFRowInput02", mode: "",
                                title: "Nghỉ việc", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "", titlestyle: "", bgstyle3: "", borderfull: "", inputstyle: ""
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>
                    </div>
                    <div className="footerModal">
                        <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => { setShowModal(false);ResetValueColumn();GetListDef(1); }}>
                            <BsSearch size={16} color='#fff' className='mr-1' />
                            Tìm kiếm
                        </button>
                    </div>
                </div>
            );
        }
    }
    const [showNotic, setShowNotic] = useState(false);
    const [typeNotic, setTypeNotic] = useState(0);
    const [typeWNotic, setTypeWNotic] = useState('');
    const [titleNotic, setTitleNotic] = useState('');
    const [contentNotic, setContentNotic] = useState('');
    const OpenNotic = (type, title, content, typeW, item) => {
        setShowNotic(true);
        setTypeNotic(type);
        setTitleNotic(title);
        setContentNotic(content);
        setTypeWNotic(typeW.toLowerCase());
    }
    const CloseNotic = () => {
        setShowNotic(false);
        setTypeNotic(0);
        setTitleNotic('');
        setContentNotic('');
        setTypeWNotic('');
    }
    const ReturnNotic = () => {
        if (typeNotic === 0) {
            return (
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWNotic === 'e' ? ("bg-[#ff0000]") : (typeWNotic === 'w' ? ("bg-[#fab237]") : (typeWNotic === 's' ? ("bg-[#02ad24]") : (null)))}`}>
                        <h3 className={`text-lg font-bold ${typeWNotic !== '' ? ("text-[#fff]") : (null)}`}>{titleNotic}</h3>
                        <button className="btnCloseModal"
                            onClick={() => CloseNotic()}> <GrClose size={18} color={typeNotic !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="bodyModal">
                        <p className="leading-relaxed text-wrap">
                            {contentNotic}
                        </p>
                    </div>
                    <div className="footerModal">
                        <button className="text-red-500 background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => CloseNotic()}>
                            Close
                        </button>
                    </div>
                </div>
            );
        }
    }
    //const [InsertTable, setInsertTable] = useState([]);
    const [loading, setLoading] = useState(true);
    const [listDef, setListDef] = useState([]);
    const [listDefFilter, setListDefFilter] = useState([]);
    const [PageF, setPageF] = useState(1);
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);
    //const [textSearch, setTextSearch] = useState('');
    const [itemSelect, setItemSelect] = useState([]);
    const ResetValueColumn = () => {//
        // setName("");
        // setFirstName("");
        // setLastName("");
        // setSex("0");
        // setBirthDate(moment(new Date()).format('yyyy-MM-DD'));
        // setMaritalstatus("0");
        // setJobTitle("");
        // setNo3("0");
        // setEducationLevel("");
        // setQualificationCode("");
        // setQualificationLevel("");
        // setDepartment("");
        // setAddress("");
        // setAddress2("");
        // setPlaceofBirth("");
        // setNativeOfPlace("");
        // setRace("");
        // setReligion("");
        // setPhoneNo("");
        // setMobilePhoneNo("");
        // setEMail("");
        // setWorkingDate(moment(new Date()).format('yyyy-MM-DD'));
        // setEmploymentDate(moment(new Date()).format('yyyy-MM-DD'));
        // setCategory("");
        // setIDCardNo("");
        // setPlaceofIssue("");
        // setDateofIssue(moment(new Date()).format('yyyy-MM-DD'));
        // setSocialInsuranceNo("");
        // setSocialInsuranceDate(moment(new Date()).format('yyyy-MM-DD'));
        // setIncometaxCode("");
        // setHospital("");
        // setBloodID("");
        // setHeight(0);
        // setWeight(0);
        // setHealthID("");
        // setHome("");
        // setForeignLanguage("");
        // setOtherQualifications("");
        // setPolitic("0");
        // setNation("");
        // setDefaultBankAccount("");
        // setDefaultBankName("");
        // setSourceCode("");
        // setResponsibilityCenter("");
        // setBlocked(0);
        // setStatus();
        // setRowID(0);
        setTBEmployee(initEmployee);
        if(Tabview==="g"){
            setItemSelect([]);
        }
    }
    const GetListDef = async (p) => {
        setLoading(true);
        //setTextSearch('');
        let strSQL = `SELECT 
            c.[RowID],
            c.[No_] AS [No],
            c.[Name],
            c.[First Name] AS [FirstName],
            c.[Last Name] AS [LastName],
            d.[Description] AS [dSex],
            c.[Birth Date] AS [BirthDate],
            x.[Name] AS [xJobTitle],
            g.[Name] AS [gDepartment],
            c.[E-Mail] AS [EMail],
            c.[Mobile Phone No_] AS [MobilePhoneNo],
            c.[Category],
            c.[Income tax Code] AS [IncometaxCode],
            c.[ID Card No_] AS [IDCardNo],
            l.[Search City] AS [lPlaceofIssue],
            c.[Date of Issue] AS [DateofIssue],
            c.[Social Insurance No_] AS [SocialInsuranceNo],
            c.[Social Insurance Date] AS [SocialInsuranceDate],
            c.[Address 2] AS [Address2],
            c.[Address],
            c.[Working Date] AS [WorkingDate],
            c.[Employment Date] AS [EmploymentDate],
            c.[Nation],
            c.[Sex],
            c.[Default Bank Account] AS [DefaultBankAccount],
            c.[Default Bank Name] AS [DefaultBankName],
            c.[Source Code] AS [SourceCode],
            c.[Responsibility Center] AS [ResponsibilityCenter],
            c.[Blocked],
            v.[Description] AS [vStatus],
            e.[Description] AS [eMarital],
            f.[Description] AS [fNo3],
            c.[Education Level] AS [EducationLevel],
            c.[Qualification Code] AS [QualificationCode],
            c.[Qualification Level] AS [QualificationLevel],
            k.[Search City] AS [kPlaceofBirth],
            i.[Search City] AS [iNativeOfPlace],
            c.[Race],
            c.[Religion],
            c.[Phone No_] AS [PhoneNo],
            c.[Hospital],
            c.[BloodID],
            c.[Height],
            c.[Weight],
            c.[Status],
            c.[Department],
            n.[Description] AS [nHealthID],
            m.[Description] AS [mHome],
            c.[Foreign Language] AS [ForeignLanguage],
            c.[Other Qualifications] AS [OtherQualifications],
            h.[Description] AS [hPolitic]
        FROM [${tb}] c 
        LEFT JOIN [DataIntLookup] f ON c.[No_3] = f.[Code] and f.[Type] =3 AND f.[YourReference] = 'sign' LEFT JOIN [Department] g ON g.[Code]=c.[Department]  
        LEFT JOIN [DataIntLookup] h ON c.[Politic] = h.[Code] and h.[Type] =6 AND h.[YourReference] = 'poli' LEFT JOIN [Post Code] i on i.[City]=c.[Native Of Place] 
        LEFT JOIN [Post Code] k on k.[City]=c.[Place of Birth] LEFT JOIN [Post Code] l on l.[City]=c.[Place of Issue] 
        LEFT JOIN [DataIntLookup] m ON c.[Home] = m.[Code] and m.[Type] =5 AND m.[YourReference] = 'home' 
        LEFT JOIN [DataIntLookup] n ON c.[HealthID] = n.[Code] and n.[Type] =4 AND n.[YourReference] = 'hea'  
        LEFT JOIN [DataIntLookup] v ON c.[Status] = v.[Code] and v.[Type] =0 AND v.[YourReference] = 'empStatus' 
        LEFT JOIN [Job Title] x ON x.[Code]=c.[Job Title]
        LEFT JOIN [DataIntLookup] e ON c.[Marital status]=e.[Code] AND e.[Type] =0 AND e.[YourReference] = 'marital'
        LEFT JOIN [DataIntLookup] d ON c.[Sex]=d.[Code] AND d.[Type] =2 AND d.[YourReference] = 'sex'
        where 1=1 ${FFDepartmentCode!==""?`AND c.[Department] = N'${AccessData.IsDBNULL(FFDepartmentCode, "")}'`:``} 
        ${FFStatus!==""?`AND c.[Status] = ${AccessData.IsDBNULL(FFStatus, 0)}`:``} 
        ${FFOff!==""?`AND c.[Blocked] = ${AccessData.IsDBNULL(FFOff, 0)}`:``} 
        ORDER by c.[Blocked],c.[No_] `;

        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let list = h.value[0];
            let fp = 0;
            if (p <= 1) { fp = 0; setPageF(1); } else { fp = p - 1; setPageF(p); }
            let list2 = list.filter((item, i) => (i >= fp * PageRecord && i < PageRecord * p));
            setListDef(list);
            setListDefFilter(list2);
            setListRecord(list.length);
            setFrRecord(parseInt((fp * PageRecord) + 1));
            let tr = parseInt(PageRecord * p);
            if (tr > list.length) { tr = list.length; }
            setToRecord(tr);
        }
        setLoading(false);
    }
    const tb = "Employee";
    const NextPreviousList = (p) => {
        setLoading(true);
        let fp = p - 1;
        if (PageRecord * p > listDef.length) {
            fp = Math.ceil((listDef.length / PageRecord)) - 1;
            p = listDef.length / PageRecord;
        }
        if (fp < 0) {
            fp = 0;
            p = 1;
        }
        setPageF(p);
        let list2 = listDef.filter((item, i) => (i >= fp * PageRecord && i < PageRecord * p));
        setListDefFilter(list2);
        setFrRecord(parseInt((fp * PageRecord) + 1));
        let tr = parseInt(PageRecord * p);
        if (tr > listDef.length) { tr = listDef.length; }
        setToRecord(tr);
        setLoading(false);
    }
    const AddNewRow = async () => {
        setLoading(true);
        let check = 0;
        let error = '';
        if (tbEmployee.Name.length < 1) {
            check = 1;
            error += "Chưa nhập họ & tên!!!.\r\n";
        }
        if (tbEmployee.Sex.length < 1) {
            check = 1;
            error += "Chưa nhập giới tính!!!.\r\n";
        }
        if (tbEmployee.JobTitle.length < 1) {
            check = 1;
            error += "Chưa nhập chức danh!!!.\r\n";
        }
        if (tbEmployee.Department.length < 1) {
            check = 1;
            error += "Chưa nhập phòng/ban!!!.\r\n";
        }
        if (tbEmployee.PhoneNo.length < 1) {
            check = 1;
            error += "Chưa nhập sđt di động!!!.\r\n";
        }
        if (tbEmployee.Category.length < 1) {
            check = 1;
            error += "Chưa nhập nhóm định khoản nhân sự tiền lương!!!.\r\n";
        }        
        if (tbEmployee.IDCardNo.length < 1) {
            check = 1;
            error += "Chưa nhập CCCD/Passport!!!.\r\n";
        }        
        if (tbEmployee.Address2.length < 1) {
            check = 1;
            error += "Chưa nhập địa chỉ tạm trú!!!.\r\n";
        }
        if (AccessData.CheckValidString(tbEmployee.Name + tbEmployee.FirstName + tbEmployee.LastName + tbEmployee.Sex + tbEmployee.Maritalstatus + tbEmployee.JobTitle + tbEmployee.No3 + tbEmployee.EducationLevel + tbEmployee.QualificationCode + tbEmployee.QualificationLevel + tbEmployee.Department + tbEmployee.Address + tbEmployee.Address2 + tbEmployee.PlaceofBirth + tbEmployee.NativeOfPlace + tbEmployee.Race + tbEmployee.Religion + tbEmployee.PhoneNo + tbEmployee.MobilePhoneNo + tbEmployee.EMail + tbEmployee.WorkingDate + tbEmployee.EmploymentDate + tbEmployee.Category + tbEmployee.IDCardNo + tbEmployee.PlaceofIssue + tbEmployee.DateofIssue + tbEmployee.SocialInsuranceNo + tbEmployee.SocialInsuranceDate + tbEmployee.IncometaxCode + tbEmployee.Hospital + tbEmployee.BloodID + tbEmployee.Height + tbEmployee.Weight + tbEmployee.HealthID + tbEmployee.Home + tbEmployee.ForeignLanguage + tbEmployee.OtherQualifications + tbEmployee.Politic + tbEmployee.Nation + tbEmployee.DefaultBankAccount + tbEmployee.DefaultBankName + tbEmployee.SourceCode + tbEmployee.ResponsibilityCenter) === false) {
            check = false;
            Error += "Dữ liệu nhập vào không được chứa ký tự đặc biệt!!!. ";
        }
        if (check > 0) {
            OpenNotic(0, "Lỗi", error, 'e', null);
        } else {
            let strcolin = "[No_],[Name],[First Name],[Last Name],[Sex],[Birth Date],[Marital status],[Job Title],[No_3],[Education Level],[Qualification Code],[Qualification Level],[Department],[Address],[Address 2],[Place of Birth],[Native Of Place],[Race],[Religion],[Phone No_],[Mobile Phone No_],[E-Mail],[Working Date],[Employment Date],[Category],[ID Card No_],[Place of Issue],[Date of Issue],[Social Insurance No_],[Social Insurance Date],[Income tax Code],[Hospital],[BloodID],[Height],[Weight],[HealthID],[Home],[Foreign Language],[Other Qualifications],[Politic],[Nation],[Default Bank Account],[Default Bank Name],[Source Code],[Responsibility Center],[Login ID],[Blocked],[Status],[Login ID],[Last Date Modified],[Last User Modified]";
            let H = await AccessData.GetListColumnTableDatabase(idsql, pwsql, TBHeader, strcolin);
            //setSOLColumn(H);
            let strSql = H.value[0];
            pno = await AccessData.GenerateOrderNo(idsql, pwsql, "employee", "");
            strSql = strSql.replaceAll("_0No_0_", pno);
            strSql = strSql.replaceAll("_0Name0_", AccessData.IsDBNULL(tbEmployee.Name, ""));
            strSql = strSql.replaceAll("_0First Name0_", AccessData.IsDBNULL(tbEmployee.FirstName, ""));
            strSql = strSql.replaceAll("_0Last Name0_", AccessData.IsDBNULL(tbEmployee.LastName, ""));
            strSql = strSql.replaceAll("_0Sex0_", AccessData.IsDBNULL(tbEmployee.Sex, 0));
            strSql = strSql.replaceAll("_0Birth Date0_", moment(tbEmployee.BirthDate).format('yyyy/MM/DD'));
            strSql = strSql.replaceAll("_0Marital status0_", AccessData.IsDBNULL(tbEmployee.Maritalstatus, 0));
            strSql = strSql.replaceAll("_0Job Title0_", AccessData.IsDBNULL(tbEmployee.JobTitle, ""));
            strSql = strSql.replaceAll("_0No_30_", AccessData.IsDBNULL(tbEmployee.No3, 0));
            strSql = strSql.replaceAll("_0Education Level0_", AccessData.IsDBNULL(tbEmployee.EducationLevel, ""));
            strSql = strSql.replaceAll("_0Qualification Code0_", AccessData.IsDBNULL(tbEmployee.QualificationCode, ""));
            strSql = strSql.replaceAll("_0Qualification Level0_", AccessData.IsDBNULL(tbEmployee.QualificationLevel, ""));
            strSql = strSql.replaceAll("_0Department0_", AccessData.IsDBNULL(tbEmployee.Department, ""));
            strSql = strSql.replaceAll("_0Address0_", AccessData.IsDBNULL(tbEmployee.Address, ""));
            strSql = strSql.replaceAll("_0Address 20_", AccessData.IsDBNULL(tbEmployee.Address2, ""));
            strSql = strSql.replaceAll("_0Place of Birth0_", AccessData.IsDBNULL(tbEmployee.PlaceofBirth, ""));
            strSql = strSql.replaceAll("_0Native Of Place0_", AccessData.IsDBNULL(tbEmployee.NativeOfPlace, ""));
            strSql = strSql.replaceAll("_0Race0_", AccessData.IsDBNULL(tbEmployee.Race, ""));
            strSql = strSql.replaceAll("_0Religion0_", AccessData.IsDBNULL(tbEmployee.Religion, ""));
            strSql = strSql.replaceAll("_0Phone No_0_", AccessData.IsDBNULL(tbEmployee.PhoneNo, ""));
            strSql = strSql.replaceAll("_0Mobile Phone No_0_", AccessData.IsDBNULL(tbEmployee.MobilePhoneNo, ""));
            strSql = strSql.replaceAll("_0E-Mail0_", AccessData.IsDBNULL(tbEmployee.EMail, ""));
            strSql = strSql.replaceAll("_0Working Date0_", moment(tbEmployee.WorkingDate).format('yyyy/MM/DD'));
            strSql = strSql.replaceAll("_0Employment Date0_", moment(tbEmployee.EmploymentDate).format('yyyy/MM/DD'));
            strSql = strSql.replaceAll("_0Category0_", AccessData.IsDBNULL(tbEmployee.Category, ""));
            strSql = strSql.replaceAll("_0ID Card No_0_", AccessData.IsDBNULL(tbEmployee.IDCardNo, ""));
            strSql = strSql.replaceAll("_0Place of Issue0_", AccessData.IsDBNULL(tbEmployee.PlaceofIssue, ""));
            strSql = strSql.replaceAll("_0Date of Issue0_", moment(tbEmployee.DateofIssue).format('yyyy/MM/DD'));
            strSql = strSql.replaceAll("_0Social Insurance No_0_", AccessData.IsDBNULL(tbEmployee.SocialInsuranceNo, ""));
            strSql = strSql.replaceAll("_0Social Insurance Date0_", moment(tbEmployee.SocialInsuranceDate).format('yyyy/MM/DD'));
            strSql = strSql.replaceAll("_0Income tax Code0_", AccessData.IsDBNULL(tbEmployee.IncometaxCode, ""));
            strSql = strSql.replaceAll("_0Hospital0_", AccessData.IsDBNULL(tbEmployee.Hospital, ""));
            strSql = strSql.replaceAll("_0BloodID0_", AccessData.IsDBNULL(tbEmployee.BloodID, ""));
            strSql = strSql.replaceAll("_0Height0_", AccessData.IsDBNULL(tbEmployee.Height, 0));
            strSql = strSql.replaceAll("_0Weight0_", AccessData.IsDBNULL(tbEmployee.Weight, 0));
            strSql = strSql.replaceAll("_0HealthID0_", AccessData.IsDBNULL(tbEmployee.HealthID, ""));
            strSql = strSql.replaceAll("_0Home0_", AccessData.IsDBNULL(tbEmployee.Home, ""));
            strSql = strSql.replaceAll("_0Foreign Language0_", AccessData.IsDBNULL(tbEmployee.ForeignLanguage, ""))
            strSql = strSql.replaceAll("_0Other Qualifications0_", AccessData.IsDBNULL(tbEmployee.OtherQualifications, ""));
            strSql = strSql.replaceAll("_0Politic0_", AccessData.IsDBNULL(tbEmployee.Politic, 0));
            strSql = strSql.replaceAll("_0Nation0_", AccessData.IsDBNULL(tbEmployee.Nation, ""));
            strSql = strSql.replaceAll("_0Default Bank Account0_", AccessData.IsDBNULL(tbEmployee.DefaultBankAccount, ""));
            strSql = strSql.replaceAll("_0Default Bank Name0_", AccessData.IsDBNULL(tbEmployee.DefaultBankName, ""));
            strSql = strSql.replaceAll("_0Source Code0_", AccessData.IsDBNULL(tbEmployee.SourceCode, ""));
            strSql = strSql.replaceAll("_0Responsibility Center0_", AccessData.IsDBNULL(tbEmployee.ResponsibilityCenter, ""));
            strSql = strSql.replaceAll("_0Login ID0_", userID);
            strSql = strSql.replaceAll("_0Blocked0_", AccessData.IsDBNULL(tbEmployee.Blocked, 0));
            strSql = strSql.replaceAll("_0Status0_", AccessData.IsDBNULL(tbEmployee.Status, 0));
            strSql = strSql.replaceAll("_0Last User Modified0_", userID);
            strSql = strSql.replaceAll("_0Last Date Modified0_", moment(new Date()).format('yyyy/MM/DD HH:mm:ss'));
            let pC = await AccessData.SetDatabase(idsql, idsql, strSql);
            if (pC.value[0].toString() === "success") {
                OpenNotic(0, "Success", "Bạn đã thêm mới " + pno.toString() + " - " + tbEmployee.Name.toString() + " thành công!!!\r\n", 's', null);
                ResetValueColumn();
                await GetListDef(PageF);
                //setNo(await AccessData.GenerateOrderNo(idsql, pwsql, "employee", ""));

            } else {
                console.log(pC.value[0].toString());
                OpenNotic(0, "Error", "Lỗi không thể thêm mới??? " + pC.value[0].toString(), 'e', null);
            }

        }
        setLoading(false);
    }
    const UpdateRow = async () => {
        setLoading(true);
        let check = 0;
        let error = '';
        if (tbEmployee.Name === "") {
            check = 1;
            error += "Chưa nhập họ & tên!!!.\r\n";
        }
        if (tbEmployee.Sex  === "") {
            check = 1;
            error += "Chưa nhập giới tính!!!.\r\n";
        }
        if (tbEmployee.JobTitle  === "") {
            check = 1;
            error += "Chưa nhập chức danh!!!.\r\n";
        }
        if (tbEmployee.Department  === "") {
            check = 1;
            error += "Chưa nhập phòng/ban!!!.\r\n";
        }
        if (tbEmployee.PhoneNo === "") {
            check = 1;
            error += "Chưa nhập sđt di động!!!.\r\n";
        }
        if (tbEmployee.Category === "") {
            check = 1;
            error += "Chưa nhập nhóm định khoản nhân sự tiền lương!!!.\r\n";
        }        
        if (tbEmployee.IDCardNo === "") {
            check = 1;
            error += "Chưa nhập CCCD/Passport!!!.\r\n";
        }        
        if (tbEmployee.Address2 === "") {
            check = 1;
            error += "Chưa nhập địa chỉ tạm trú!!!.\r\n";
        }        
        if (AccessData.CheckValidString(tbEmployee.Name + tbEmployee.FirstName + tbEmployee.LastName + tbEmployee.Sex + tbEmployee.Maritalstatus + tbEmployee.JobTitle + tbEmployee.No3 + tbEmployee.EducationLevel + tbEmployee.QualificationCode + tbEmployee.QualificationLevel + tbEmployee.Department + tbEmployee.Address + tbEmployee.Address2 + tbEmployee.PlaceofBirth + tbEmployee.NativeOfPlace + tbEmployee.Race + tbEmployee.Religion + tbEmployee.PhoneNo + tbEmployee.MobilePhoneNo + tbEmployee.EMail + tbEmployee.WorkingDate + tbEmployee.EmploymentDate + tbEmployee.Category + tbEmployee.IDCardNo + tbEmployee.PlaceofIssue + tbEmployee.DateofIssue + tbEmployee.SocialInsuranceNo + tbEmployee.SocialInsuranceDate + tbEmployee.IncometaxCode + tbEmployee.Hospital + tbEmployee.BloodID + tbEmployee.Height + tbEmployee.Weight + tbEmployee.HealthID + tbEmployee.Home + tbEmployee.ForeignLanguage + tbEmployee.OtherQualifications + tbEmployee.Politic + tbEmployee.Nation + tbEmployee.DefaultBankAccount + tbEmployee.DefaultBankName + tbEmployee.SourceCode + tbEmployee.ResponsibilityCenter) === false) {
            check = false;
            Error += "Dữ liệu nhập vào không được chứa ký tự đặc biệt!!!. ";
        }
        if (check > 0) {
            OpenNotic(0, "Lỗi", error, 'e', null);
        } else {
            let strSql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, TBHeader, 
            "[Name] = N'" + AccessData.IsDBNULL(tbEmployee.Name, "") + "',[First Name] = N'" + AccessData.IsDBNULL(tbEmployee.FirstName, "") + "',[Last Name]=N'" + AccessData.IsDBNULL(tbEmployee.LastName, "") + "', [Sex] = " + AccessData.IsDBNULL(tbEmployee.Sex, 0) + ",[Marital status] = " + AccessData.IsDBNULL(tbEmployee.Maritalstatus, 0) + ","
            +"[Job Title] = N'" + AccessData.IsDBNULL(tbEmployee.JobTitle, "") + "',[Birth Date]='" + moment(tbEmployee.BirthDate).format('yyyy/MM/DD') + "',[No_3] = " + AccessData.IsDBNULL(tbEmployee.No3, 0) + ",[Education Level] = N'" + AccessData.IsDBNULL(tbEmployee.EducationLevel, "") + "',[Qualification Code] = N'" + AccessData.IsDBNULL(tbEmployee.QualificationCode, "") + "',"
            +"[Qualification Level] = N'" + AccessData.IsDBNULL(tbEmployee.QualificationLevel, "") + "',[Department] = N'" + AccessData.IsDBNULL(tbEmployee.Department, "") + "',[Address] = N'" + AccessData.IsDBNULL(tbEmployee.Address, "") + "',[Address 2] = N'" + AccessData.IsDBNULL(tbEmployee.Address2, "") + "',[Blocked] = " + AccessData.IsDBNULL(tbEmployee.Blocked, 0) + ","
            +"[Place of Birth] = N'" + AccessData.IsDBNULL(tbEmployee.PlaceofBirth, "") + "',[Native Of Place] = N'" + AccessData.IsDBNULL(tbEmployee.NativeOfPlace, "") + "',[Race] = N'" + AccessData.IsDBNULL(tbEmployee.Race, "") + "',[Religion] = N'" + AccessData.IsDBNULL(tbEmployee.Religion, "") + "',[Phone No_] = N'" + AccessData.IsDBNULL(tbEmployee.PhoneNo, "") + "',"
            +"[Mobile Phone No_] = N'" + AccessData.IsDBNULL(tbEmployee.MobilePhoneNo, "") + "',[E-Mail] = N'" + AccessData.IsDBNULL(tbEmployee.EMail, "") + "',[Working Date]='" + moment(tbEmployee.WorkingDate).format('yyyy/MM/DD') + "',[Employment Date]='" + moment(tbEmployee.EmploymentDate).format('yyyy/MM/DD') + "',[Category] = N'" + AccessData.IsDBNULL(tbEmployee.Category, "") + "',"
            +"[ID Card No_] = N'" + AccessData.IsDBNULL(tbEmployee.IDCardNo, "") + "',[Place of Issue] = N'" + AccessData.IsDBNULL(tbEmployee.PlaceofIssue, "") + "',[Date of Issue]='" + moment(tbEmployee.DateofIssue).format('yyyy/MM/DD') + "',[Social Insurance No_] = N'" + AccessData.IsDBNULL(tbEmployee.SocialInsuranceNo, "") + "',[Social Insurance Date]='" + moment(tbEmployee.SocialInsuranceDate).format('yyyy/MM/DD') + "',"
            +"[Income tax Code] = N'" + AccessData.IsDBNULL(tbEmployee.IncometaxCode, "") + "',[Hospital] = N'" + AccessData.IsDBNULL(tbEmployee.Hospital, "") + "',[BloodID] = N'" + AccessData.IsDBNULL(tbEmployee.BloodID, "") + "',[Height] = " + AccessData.IsDBNULL(tbEmployee.Height, 0) + ",[Weight]= " + AccessData.IsDBNULL(tbEmployee.Weight, 0) + ",[HealthID]= '" + AccessData.IsDBNULL(tbEmployee.HealthID, "") + "',"
            +"[Home]= '" + AccessData.IsDBNULL(tbEmployee.Home, "") + "',[Foreign Language]= N'" + AccessData.IsDBNULL(tbEmployee.ForeignLanguage, "") + "',[Other Qualifications]= N'" + AccessData.IsDBNULL(tbEmployee.OtherQualifications, "") + "',[Politic] = " + AccessData.IsDBNULL(tbEmployee.Politic, 0) + ",[Nation] = N'" + AccessData.IsDBNULL(tbEmployee.Nation, "") + "',"
            +"[Default Bank Account] = N'" + AccessData.IsDBNULL(tbEmployee.DefaultBankAccount, "") + "',[Default Bank Name] = N'" + AccessData.IsDBNULL(tbEmployee.DefaultBankName, "") + "',[Source Code] = N'" + AccessData.IsDBNULL(tbEmployee.SourceCode, "") + "',[Responsibility Center] = N'" + AccessData.IsDBNULL(tbEmployee.ResponsibilityCenter, "") + "',"
            +"[Last Date Modified]='"+moment(new Date()).format('yyyy/MM/DD HH:mm:ss')+"',[Last User Modified]=N'"+userID+"'"," [RowID] = " + tbEmployee.RowID + " AND [No_]=N'"+tbEmployee.No.toString()+"';");
            let pC = await AccessData.SetDatabase(idsql, idsql, strSql);
            if (pC.value[0].toString() === "success") {
                OpenNotic(0, "Success", "Bạn đã cập nhật " + tbEmployee.No.toString() + " - " + tbEmployee.Name.toString() + " thành công!!!\r\n", 's', null);
                await GetListDef(PageF);
                CloseModal();
                ResetValueColumn();
            } else {
                console.log(pC.value[0].toString());
                OpenNotic(0, "Error", "Lỗi không thể cập nhật??? " + pC.value[0].toString(), 'e', null);
            }
        }
        setLoading(false);
    }
    const Delete = async () => {
        setLoading(true);
        let check = 0;
        let error = '';
        if (!itemSelect) {
            check = 1;
            error += 'Bạn chưa chọn dữ liệu cần xóa!!!\r\n ';
        }
        if (check > 0) {
            OpenNotic(0, "Lỗi", error, 'e', null);
        } else {
            let strSql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, TBHeader,"[Status] = 104, [Last Date Modified]='"+moment(new Date()).format('yyyy/MM/DD HH:mm:ss')+"',[Last User Modified]=N'"+userID+"'"," [RowID] = " + itemSelect.RowID + " AND [No_]=N'"+itemSelect.No+"'");
            //console.log(strSql);
            let pC = await AccessData.SetDatabase(idsql, idsql, strSql);
            if (pC.value[0].toString() === "success") {
                OpenNotic(0, "Success", "Bạn đã xóa " + AccessData.IsDBNULL(itemSelect.No, '') + " - " + AccessData.IsDBNULL(itemSelect.Name, '') + " thành công!!!", 's', null);
                await GetListDef(PageF);
                CloseModal();
                ResetValueColumn();
            } else {
                console.log(pC.value[0].toString());
                OpenNotic(0, "Error", "Lỗi không thể xóa??? " + pC.value[0].toString(), 'e', null);
            }
        }
        setLoading(false);
    }
    // const [No, setNo] = useState("");
    // const [Temp, setTemp] = useState("");
    // const [Name, setName] = useState("");
    // const [Address, setAddress] = useState();
    // const [Type, setType] = useState("");
    // const [TypeNo, setTypeNo] = useState(0);
    // const [PhoneNo, setPhoneNo] = useState("");
    // const [SourceCode, setSourceCode] = useState("");
    // const [ResponsibilityCenter, setResponsibilityCenter] = useState("");
    // const [AssetNo, setAssetNo] = useState("");
    // const [AssetNoCode, setAssetNoCode] = useState("");
    // const [UseADCS, setUseADCS] = useState(0);
    // const [InventoryValueZero, setInventoryValueZero] = useState("");
    // const [InventoryValueZeroNo, setInventoryValueZeroNo] = useState("");
    // const [CheckApplyLocation, setCheckApplyLocation] = useState(0);
    // const [TransferDate, setTransferDate] = useState("");
    // const [Totaling, setTotaling] = useState("");
    // const [RowID, setRowID] = useState(null);
    // const [Open, setOpen] = useState("");
    // const [Open2, setOpen2] = useState("");
    ////

    // const [No, setNo] = useState()
    // const [Name, setName] = useState()
    // const [FirstName, setFirstName] = useState()
    // const [LastName, setLastName] = useState()
    // const [Sex, setSex] = useState()
    // const [SexNo, setSexNo] = useState()
    // const [BirthDate, setBirthDate] = useState(moment(new Date()).format('yyyy-MM-DD'));
    // const [Maritalstatus, setMaritalstatus] = useState()
    // const [JobTitle, setJobTitle] = useState()
    // const [No3, setNo3] = useState()
    // const [EducationLevel, setEducationLevel] = useState()
    // const [QualificationCode, setQualificationCode] = useState()
    // const [QualificationLevel, setQualificationLevel] = useState()
    // const [Department, setDepartment] = useState()
    // const [Address, setAddress] = useState()
    // const [Address2, setAddress2] = useState()
    // const [PlaceofBirth, setPlaceofBirth] = useState()
    // const [NativeOfPlace, setNativeOfPlace] = useState()
    // const [Race, setRace] = useState()
    // const [Religion, setReligion] = useState()
    // const [PhoneNo, setPhoneNo] = useState()
    // const [MobilePhoneNo, setMobilePhoneNo] = useState()
    // const [EMail, setEMail] = useState()
    // const [WorkingDate, setWorkingDate] = useState(moment(new Date()).format('yyyy-MM-DD'));
    // const [EmploymentDate, setEmploymentDate] = useState(moment(new Date()).format('yyyy-MM-DD'));
    // const [Category, setCategory] = useState()
    // const [IDCardNo, setIDCardNo] = useState()
    // const [PlaceofIssue, setPlaceofIssue] = useState()
    // const [DateofIssue, setDateofIssue] = useState(moment(new Date()).format('yyyy-MM-DD'))
    // const [SocialInsuranceNo, setSocialInsuranceNo] = useState()
    // const [SocialInsuranceDate, setSocialInsuranceDate] = useState(moment(new Date()).format('yyyy-MM-DD'));
    // const [IncometaxCode, setIncometaxCode] = useState()
    // const [Hospital, setHospital] = useState()
    // const [BloodID, setBloodID] = useState()
    // const [Height, setHeight] = useState(0)
    // const [Weight, setWeight] = useState(0)
    // const [HealthID, setHealthID] = useState()
    // const [Home, setHome] = useState()
    // const [ForeignLanguage, setForeignLanguage] = useState()
    // const [OtherQualifications, setOtherQualifications] = useState()
    // const [Politic, setPolitic] = useState()
    // const [Nation, setNation] = useState()
    // const [DefaultBankAccount, setDefaultBankAccount] = useState()
    // const [DefaultBankName, setDefaultBankName] = useState()
    // const [SourceCode, setSourceCode] = useState()
    // const [ResponsibilityCenter, setResponsibilityCenter] = useState()
    // const [Blocked, setBlocked] = useState()
    // const [Status, setStatus] = useState()
    // const [RowID, setRowID] = useState(0);

    // const [No, setNo] = useState("");
    // const [Name, setName] = useState("");
    // const [FirstName, setFirstName] = useState("");
    // const [LastName, setLastName] = useState("");
    // const [Sex, setSex] = useState("0");
    // const [BirthDate, setBirthDate] = useState(moment(new Date()).format('yyyy-MM-DD'));
    // const [Maritalstatus, setMaritalstatus] = useState("0");
    // const [JobTitle, setJobTitle] = useState("");
    // const [No3, setNo3] = useState("");
    // const [EducationLevel, setEducationLevel] = useState("");
    // const [QualificationCode, setQualificationCode] = useState("");
    // const [QualificationLevel, setQualificationLevel] = useState("");
    // const [Department, setDepartment] = useState("");
    // const [Address, setAddress] = useState("");
    // const [Address2, setAddress2] = useState("");
    // const [PlaceofBirth, setPlaceofBirth] = useState("");
    // const [NativeOfPlace, setNativeOfPlace] = useState("");
    // //const [Temp, setTemp] = useState("");
    // const [Race, setRace] = useState("");
    // const [Religion, setReligion] = useState("");
    // const [PhoneNo, setPhoneNo] = useState("");
    // const [MobilePhoneNo, setMobilePhoneNo] = useState("");
    // const [EMail, setEMail] = useState("");
    // const [WorkingDate, setWorkingDate] = useState(moment(new Date()).format('yyyy-MM-DD'));
    // const [EmploymentDate, setEmploymentDate] = useState(moment(new Date()).format('yyyy-MM-DD'));
    // const [Category, setCategory] = useState("");
    // const [IDCardNo, setIDCardNo] = useState("");
    // const [PlaceofIssue, setPlaceofIssue] = useState("");
    // const [DateofIssue, setDateofIssue] = useState(moment(new Date()).format('yyyy-MM-DD'))
    // const [SocialInsuranceNo, setSocialInsuranceNo] = useState("");
    // const [SocialInsuranceDate, setSocialInsuranceDate] = useState(moment(new Date()).format('yyyy-MM-DD'));
    // const [IncometaxCode, setIncometaxCode] = useState("");
    // const [Hospital, setHospital] = useState("");
    // const [BloodID, setBloodID] = useState("");
    // const [Height, setHeight] = useState(0);
    // const [Weight, setWeight] = useState(0);
    // const [HealthID, setHealthID] = useState("");
    // const [Home, setHome] = useState("");
    // const [ForeignLanguage, setForeignLanguage] = useState("");
    // const [OtherQualifications, setOtherQualifications] = useState("");
    // const [Politic, setPolitic] = useState("");
    // const [Nation, setNation] = useState("");
    // const [DefaultBankAccount, setDefaultBankAccount] = useState("");
    // const [DefaultBankName, setDefaultBankName] = useState("");
    const [SourceCode] = useState("");
    //const [ResponsibilityCenter, setResponsibilityCenter] = useState("");
    //const [Status, setStatus] = useState();
    //const [Blocked, setBlocked] = useState(0);
    //const [RowID, setRowID] = useState(0);
    //const [FFName, setFFName] = useState("%");
    const [FFDepartmentCode, setFFDepartmentCode] = useState("");
    const [FFStatus, setFFStatus] = useState('');
    const [FFOff, setFFOff] = useState(0);

    const initEmployee = {
        No: "",
        Name: "",
        FirstName: "",
        LastName: "",
        Sex: "0",
        BirthDate: moment(new Date()).format('yyyy-MM-DD'),
        Maritalstatus: "0",
        JobTitle: "",
        No3: "0",
        EducationLevel: "",
        QualificationCode: "",
        QualificationLevel: "",
        Department: "",
        Address: "",
        Address2: "",
        PlaceofBirth: "",
        NativeOfPlace: "",
        Race: "",
        Religion: "",
        PhoneNo: "",
        MobilePhoneNo: "",
        EMail: "",
        WorkingDate: moment(new Date()).format('yyyy-MM-DD'),
        EmploymentDate: moment(new Date()).format('yyyy-MM-DD'),
        Category: "",
        IDCardNo: "",
        PlaceofIssue: "",
        DateofIssue: moment(new Date()).format('yyyy-MM-DD'),
        SocialInsuranceNo: "",
        SocialInsuranceDate: moment(new Date()).format('yyyy-MM-DD'),
        IncometaxCode: "",
        Hospital: "",
        BloodID: "",
        Height: 0,
        Weight: 0,
        HealthID: "",
        Home: "",
        ForeignLanguage: "",
        OtherQualifications: "",
        Politic: "0",
        Nation: "",
        DefaultBankAccount: "",
        DefaultBankName: "",
        SourceCode: "",
        ResponsibilityCenter: "",
        Blocked: 0,
        Status: 0,
        RowID: 0
    };

    const [tbEmployee, setTBEmployee] = useState();

    const [listSex, setListSex] = useState([]);
    //const [listMaritalstatus, setListMaritalstatus] = useState([]);
    const [listJobTitle, setListJobTitle] = useState([]);
    //const [listNo3, setListNo3] = useState([]);
    //const [listEducationLevel, setListEducationLevel] = useState([]);
    //const [listQualificationCode, setListQualificationCode] = useState([]);
    //const [listQualificationLevel, setListQualificationLevel] = useState([]);
    const [listDepartment, setListDepartment] = useState([]);
    //const [listPlaceofBirth, setListPlaceofBirth] = useState([]);
    //const [listRace, setListRace] = useState([]);
    //const [listReligion, setListReligion] = useState([]);
    const [listCategory, setListCategory] = useState([]);
    const [listPlaceofIssue, setListPlaceofIssue] = useState([]);
    const [listSocialInsuranceNo, setListSocialInsuranceNo] = useState([]);
    //const [listHospital, setListHospital] = useState([]);
    //const [listBlood, setListBlood] = useState([]);
    //const [listHealthID, setListHealthID] = useState([]);
    //const [listHome, setListHome] = useState([]);
    //const [listLanguage, setListLanguage] = useState([]);
    //const [listPolitic, setListPolitic] = useState([]);

    const [listStatus, setListStatus] = useState([]);
    const [listNo3, setListNo3] = useState([]);
    const getListDataInt = async () => {
        let strSQL = `SELECT d.[RowID],d.[Code],d.[Description],d.[Type],d.[YourReference],d.[Description2] 
                FROM [DataIntLookup] d 
                WHERE d.[YourReference] = N'empStatus' OR d.[YourReference] = N'sign'
                ORDER BY d.[YourReference],d.[Type],d.[Code],d.[RowID];`;
        let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);      
        if(h){
            let list = h.value[0];             
            let newdt = list.filter((item) => {
                return parseInt(item.Type)===0;
            }).map((item) => ({
                label: item.Description, 
                value: parseInt(item.Code),
                item:item
            }));
            setListStatus(newdt);
            let newdt2 = list.filter((item) => {
                return parseInt(item.Type)===3;
            }).map((item) => ({
                label: item.Description, 
                value: parseInt(item.Code),
                item:item
            }));
            setListNo3(newdt2);
        }        
    }
    const listOff = [{value:0,label:"HĐ"},{value:1,label:"Đã nghỉ việc"}];

    const [listSourceCode, setListSourceCode] = useState([]);
    const [listResponsibility, setListResponsibility] = useState([]);
    const GetListSex = async () => {
        setLoading(true);
        let strSQL = `SELECT e.[Code],e.[Description] FROM [DataIntLookup] e Where e.[Type] =2 AND e.[YourReference] = 'sex' ORDER BY e.[Code];`;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let p = h.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    label: item.Description,
                    value: item.Code
                }));
                setListSex(ListData);
            }
        }
        setLoading(false);
    }
    const GetListJobTitle = async () => {
        setLoading(true);
        let strSQL = `SELECT e.[Code],e.[Name] FROM [Job Title] e ORDER BY e.[Code];`;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let p = h.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    label: item.Name,
                    value: item.Code
                }));
                setListJobTitle(ListData);
            }
        }
        setLoading(false);
    }
    // const GetListMaritalstatus = async () => {
    //     setLoading(true);
    //     let strSQL = `SELECT e.[Code],e.[Description] FROM [DataIntLookup] e  Where e.[Type] =0 AND e.[YourReference] = 'marital' ORDER BY e.[Code];`;
    //     let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
    //     if (h) {
    //         let p = h.value[0];
    //         if (p) {
    //             const ListData = p.map((item) => ({
    //                 label: item.Description,
    //                 value: item.Code
    //             }));
    //             setListMaritalstatus(ListData);
    //         }
    //     }
    //     setLoading(false);
    // }
    // const GetListNo3 = async () => {
    //     setLoading(true);
    //     let strSQL = `SELECT e.[Code],e.[Description] FROM [DataIntLookup] e Where e.[Type] =3 AND e.[YourReference] = 'sign' ORDER BY e.[Code];`;
    //     let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
    //     if (h) {
    //         let p = h.value[0];
    //         if (p) {
    //             const ListData = p.map((item) => ({
    //                 label: item.Description,
    //                 value: item.Code
    //             }));
    //             setListNo3(ListData);
    //         }
    //     }
    //     setLoading(false);
    // }
    // const GetListEducationLevel = async () => {
    //     setLoading(true);
    //     let strSQL = `SELECT e.[Education Code] [Code],e.[Education Name] [Name] FROM [Education] e ORDER BY e.[Education Code];`;
    //     let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
    //     if (h) {
    //         let p = h.value[0];
    //         if (p) {
    //             const ListData = p.map((item) => ({
    //                 label: item.Name,
    //                 value: item.Code
    //             }));
    //             setListEducationLevel(ListData);
    //         }
    //     }
    //     setLoading(false);
    // }
    // const GetListQualificationCode = async () => {
    //     setLoading(true);
    //     let strSQL = `SELECT e.[Code],e.[Description] [Name] FROM [Industry Group] e ORDER BY e.[Code]`;
    //     let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
    //     if (h) {
    //         let p = h.value[0];
    //         if (p) {
    //             const ListData = p.map((item) => ({
    //                 label: item.Name,
    //                 value: item.Code
    //             }));
    //             setListQualificationCode(ListData);
    //         }
    //     }
    //     setLoading(false);
    // }
    // const GetListQualificationLevel = async () => {
    //     setLoading(true);
    //     let strSQL = `SELECT e.[Code],e.[Description] [Name] FROM [Qualification] e ORDER BY e.[Code];`;
    //     let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
    //     if (h) {
    //         let p = h.value[0];
    //         if (p) {
    //             const ListData = p.map((item) => ({
    //                 label: item.Name,
    //                 value: item.Code
    //             }));
    //             setListQualificationLevel(ListData);
    //         }
    //     }
    //     setLoading(false);
    // }
    const GetListDepartment = async () => {
        setLoading(true);
        let strSQL = `SELECT e.[Code],e.[Name] FROM [Department] e ORDER BY e.[Code];`;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let p = h.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    label: item.Code + " " + item.Name,
                    value: item.Code
                }));
                setListDepartment(ListData);
            }
        }
        setLoading(false);
    }
    // const GetListPlaceofBirth = async () => {
    //     setLoading(true);
    //     let strSQL = `SELECT e.[City] [Code],e.[Search City] [Name] FROM [Post Code] e ORDER BY e.[Search City];`;
    //     let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
    //     if (h) {
    //         let p = h.value[0];
    //         if (p) {
    //             const ListData = p.map((item) => ({
    //                 label: item.Name,
    //                 value: item.Code
    //             }));
    //             setListPlaceofBirth(ListData);
    //         }
    //     }
    //     setLoading(false);
    // }
    // const GetListRace = async () => {
    //     setLoading(true);
    //     let strSQL = `SELECT e.[NationID] [Code],e.[NationName] [Name] FROM [Nation] e ORDER BY e.[NationID];`;
    //     let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
    //     if (h) {
    //         let p = h.value[0];
    //         if (p) {
    //             const ListData = p.map((item) => ({
    //                 label: item.Name,
    //                 value: item.Code
    //             }));
    //             setListRace(ListData);
    //         }
    //     }
    //     setLoading(false);
    // }
    // const GetListReligion = async () => {
    //     setLoading(true);
    //     let strSQL = `SELECT e.[ReligiousID] [Code],e.[ReligiousName] [Name] FROM [Religious] e ORDER BY e.[ReligiousID];`;
    //     let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
    //     if (h) {
    //         let p = h.value[0];
    //         if (p) {
    //             const ListData = p.map((item) => ({
    //                 label: item.Name,
    //                 value: item.Code
    //             }));
    //             setListReligion(ListData);
    //         }
    //     }
    //     setLoading(false);
    // }
    const GetListCategory = async () => {
        setLoading(true);
        let strSQL = ` SELECT e.[Code],e.[Description] [Name] FROM [Employee Posting Profile] e ORDER BY e.[Code];`;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let p = h.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    label: item.Code,
                    value: item.Code
                }));
                setListCategory(ListData);
            }
        }
        setLoading(false);
    }
    const GetListPlaceofIssue = async () => {
        setLoading(true);
        let strSQL = `SELECT e.[City] [Code],e.[Search City] [Name] FROM [Post Code] e ORDER BY e.[City];`;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let p = h.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    label: item.Name,
                    value: item.Code
                }));
                setListPlaceofIssue(ListData);
            }
        }
        setLoading(false);
    }
    const GetListSocialInsuranceNo = async () => {
        setLoading(true);
        let strSQL = `SELECT e.[No_] [Code],e.[Employee No_] [Name] FROM [HR Social Insurance] e ORDER BY e.[No_];`;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let p = h.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    label: item.Name,
                    value: item.Code
                }));
                setListSocialInsuranceNo(ListData);
            }
        }
        setLoading(false);
    }
    // const GetListHospital = async () => {
    //     setLoading(true);
    //     let strSQL = ` SELECT e.[Code],e.[Name] FROM [Hospital] e ORDER BY e.[Code];`;
    //     let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
    //     if (h) {
    //         let p = h.value[0];
    //         if (p) {
    //             const ListData = p.map((item) => ({
    //                 label: item.Name,
    //                 value: item.Code
    //             }));
    //             setListHospital(ListData);
    //         }
    //     }
    //     setLoading(false);
    // }
    // const GetListBlood = async () => {
    //     setLoading(true);
    //     let strSQL =  SELECT e.[BloodID] [Code],e.[BloodName] [Name] FROM [Blood] e ORDER BY e.[BloodID];`;
    //     let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
    //     if (h) {
    //         let p = h.value[0];
    //         if (p) {
    //             const ListData = p.map((item) => ({
    //                 label: item.Name,
    //                 value: item.Code
    //             }));
    //             setListBlood(ListData);
    //         }
    //     }
    //     setLoading(false);
    // }
    // const GetListHealthID = async () => {
    //     setLoading(true);
    //     let strSQL = `SELECT e.[Code],e.[Description] FROM [DataIntLookup] e Where e.[Type] =4 AND e.[YourReference] = 'hea' ORDER BY e.[Code];`;
    //     let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
    //     if (h) {
    //         let p = h.value[0];
    //         if (p) {
    //             const ListData = p.map((item) => ({
    //                 label: item.Description,
    //                 value: item.Code
    //             }));
    //             setListHealthID(ListData);
    //         }
    //     }
    //     setLoading(false);
    // }
    // const GetListHome = async () => {
    //     setLoading(true);
    //     let strSQL = `SELECT e.[Code],e.[Description] FROM [DataIntLookup] e Where e.[Type] =5 AND e.[YourReference] = 'home' ORDER BY e.[Code];`;
    //     let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
    //     if (h) {
    //         let p = h.value[0];
    //         if (p) {
    //             const ListData = p.map((item) => ({
    //                 label: item.Description,
    //                 value: item.Code
    //             }));
    //             setListHome(ListData);
    //         }
    //     }
    //     setLoading(false);
    // }
    // const GetListLanguage = async () => {
    //     setLoading(true);
    //     let strSQL = `SELECT e.[Code],e.[Name] FROM [Language] e ORDER BY e.[Code];`;
    //     let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
    //     if (h) {
    //         let p = h.value[0];
    //         if (p) {
    //             const ListData = p.map((item) => ({
    //                 label: item.Description,
    //                 value: item.Code
    //             }));
    //             setListLanguage(ListData);
    //         }
    //     }
    //     setLoading(false);
    // }
    // const GetListPolitic = async () => {
    //     setLoading(true);
    //     let strSQL = `SELECT e.[Code],e.[Description] FROM [DataIntLookup] e Where e.[Type] =6 AND e.[YourReference] = 'poli' ORDER BY e.[Code];`;
    //     let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
    //     if (h) {
    //         let p = h.value[0];
    //         if (p) {
    //             const ListData = p.map((item) => ({
    //                 label: item.Description,
    //                 value: item.Code
    //             }));
    //             setListPolitic(ListData);
    //         }
    //     }
    //     setLoading(false);
    // }
    const GetListSourceCode = async () => {
        setLoading(true);
        let strSQL = `SELECT e.[Code],e.[Description] FROM [Source Code] e 
         ORDER BY e.[Code];`;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let p = h.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    label: item.Code + " " + item.Description,
                    value: item.Code
                }));
                setListSourceCode(ListData);
            }
        }
        setLoading(false);
    }
    const GetListResponsibility = async (pSourcCode) => {
        setLoading(true);
        let strSQL = `SELECT e.[Code],e.[Name] FROM [Responsibility Center] e WHERE e.[Source Code]=N'${pSourcCode}' ORDER BY e.[Code];`;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let p = h.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    sourcecode: item.SourceCode,
                    label: item.Code + " " + item.Name,
                    value: item.Code
                }));
                setListResponsibility(ListData);
            }
        }
        setLoading(false);
    }
    // const [listType, setListType] = useState([]);
    // const GetListType = async () => {
    //     setLoading(true);
    //     let strSQL = `SELECT e.[Code],e.[Description] FROM [DataIntLookup] e Where e.[Type] =8 AND e.[YourReference] = 'lo'  ORDER BY e.[Code];`;
     //     let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
    //     if (h) {
    //         let p = h.value[0];
    //         if (p) {
    //             const ListData = p.map((item) => ({
    //                 label: item.Code + " " + item.Description,
    //                 value: item.Code
    //             }));
    //             setListType(ListData);
    //         }
    //     }
    //     setLoading(false);
    // }
    const [listFFDepartment, setListFFDepartment] = useState([]);
    const GetListFFDepartment = async () => {
        setLoading(true);
        let strSQL = `SELECT e.[Code],e.[Name] FROM [Department] e ORDER BY e.[Code];`;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let p = h.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    label: item.Code + " " + item.Name,
                    value: item.Code
                }));
                setListFFDepartment(ListData);
            }
        }
        setLoading(false);
    }
    const ClickRow = async (item) => {
        if (Tabview === "g") {
            if (itemSelect === item) {
                setItemSelect([]);
            } else {
                setItemSelect(item);
            }
        }
        // else if(Tabview==="d"){
        //     if(itemSelectSG===item){
        //         setItemSelectSG([]);
        //     }else{
        //         setItemSelectSG(item);
        //     }
        // }
    }

    const HandlerPagination = (p,itemlist,type) => {
        if(type===0){
            NextPreviousList(p);
        } 
    }
    const HandlerRowInputChange = (value,type) => {
        if(parseInt(type)===100){
            setFFDepartmentCode(value);
        }
        else if(parseInt(type)===101){
            setFFStatus(parseInt(value));
        }
        else if(parseInt(type)===102){
            setFFOff(parseInt(value));
        }
    }

    useEffect(() => {
        (async () => {
            await GetListDef(1);
            await getListDataInt();
            let t = AccessData.CheckRolesUser(UserRoles, codemenu);
            setMenuRoles(t[0]);
            window.addEventListener('keydown', e => {
                // if (e.key === 'Escape') {
                //     setItemSelect([]);
                // }
            });
        })(); 
    }, []);

    return (
        <div className='flex flex-wrap h-full w-full bg-transparent bg-cover py-1 px-1'>
            <div className='w-full h-7 flex cursor-pointer hover:underline hover:underline-offset-1'>
                {/* <Icons.BsArrowLeft className="self-center mr-2" size={16} onClick={() => { props.handler('', -1) }} />
                <p className="self-center font-medium">{scrname}</p> */}
                <div className="w-full h-7 flex">
                    <HeaderPage type={0} scrname={scrname} handler={props.handler} />
                </div>
            </div>
            {Tabview === "g" && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                <div className='flex flex-wrap bg-[#fff] min-h-[600px] overflow-x-hidden py-1 px-1'>
                    <div className="flex flex-wrap w-screen items-center cursor-pointer">
                        <div className='divbutonH bg-[#0F3ED5]' title='Reload dữ liệu' onClick={debounce(() => { GetListDef(1); }, 500)}>
                            <BsArrowClockwise size={18} color='#fff' />
                        </div>
                        {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1) ? (
                            <div className='divbutonH bg-[#02c41c]' title='Thêm mới dữ liệu' onClick={() => { OpenModal(1, "Thêm mới dữ liệu", "", '', null) }}>
                                <FaPlus size={18} color='#fff' />
                            </div>
                        ) : (null)}
                        {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) && parseInt(itemSelect.Status) !== 104 ? (
                            <div className='divbutonH bg-[#ffb854]' title='Chỉnh sửa dữ liệu' onClick={() => { OpenModal(2, "Chỉnh sửa dữ liệu", "", '', itemSelect) }}>
                                <RiEdit2Line size={18} color='#fff' />
                            </div>
                        ) : (null)}
                        {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1) && parseInt(itemSelect.Status) !== 104 ? (
                            <div className='divbutonH bg-[#ff0d00]' title='Xóa dữ liệu' onClick={() => { OpenModal(104, "Warning", "Bạn chắc chắn muốn xóa dữ liệu???\r\n " + AccessData.IsDBNULL(itemSelect.No, '') + " - " + AccessData.IsDBNULL(itemSelect.Name, ''), 'w', null) }}>
                                <IoIosTrash size={18} color='#fff' />
                            </div>
                        ) : (null)}
                        <div className='flex ml-auto'>
                            <InputSearchList type={0} listDef={listDef} setListDefFilter={setListDefFilter} PageF={PageF}
                                            setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
                                          
                            {/* <div className='divSearchH'>
                                <input type="text" id="txtsearch" value={textSearch} onChange={(e) => { searchListDef(e.target.value) }} className="h-7 text-[#000] block flex-1 min-w-0 w-full text-[13px] outline-0" placeholder="Search here..." />
                            </div> */}
                            <div className='divbtnFilterH bg-[#fff]' title='Lọc dữ liệu' onClick={() => { OpenModal(500, "Lọc dữ liệu", "Lọc dữ liệu", '', null); }}>
                                <TfiFilter size={16} color='#000' />
                            </div>
                        </div>
                    </div>
                    <div className={`${AccessData.TableHO} w-screen overflow-auto my-2 flex items-start`}> {/* h-[calc(100vh-170px)] */}
                        <TableAutomatic
                            List={listDef}
                            ListFilter={listDefFilter}
                            ClickRow={ClickRow}
                            RowSelect={itemSelect}
                            ColumnKey={"RowID"}
                            SumColumn={false}
                            indexCol={false}
                            FixColumn={2}
                            ArrayColumn={{
                                Title: ['Mã NV','Họ & tên','Giới tính','Ngày sinh','Chức danh','Phòng ban','Chữ ký CT','E-Mail','SĐT','Nhóm ĐK','MST TNCN', 'CMND/Passport','Nơi cấp','Ngày cấp','MS BHX','Ngày TG BHXH','Đ/c tạm trú','Đ/c thường trú', 'Ngày b.đầu làm','Ngày ký HĐLĐ','Quốc tịch','Số tài khoản','Tên ngân hàng','Chi nhánh','TTPP','Nghỉ vệc','Trạng thái'],
                                Column: ['No','Name','dSex','BirthDate','xJobTitle','gDepartment','fNo3','EMail','MobilePhoneNo','Category','IncometaxCode','IDCardNo','lPlaceofIssue','DateofIssue','SocialInsuranceNo','SocialInsuranceDate','Address2','Address','WorkingDate','EmploymentDate','Nation','DefaultBankAccount','DefaultBankName','SourceCode','ResponsibilityCenter','Blocked','vStatus'],
                                ColumnType: ['','','','d','','','','','','','','','','d','','d','','','d','d','','','','','','checkbox|1',''],
                                ColumnClass: ['left-0 min-w-20 max-w-20','left-20','','','','','','','','','','','','','','','','','','','','','','','','',''],
                                ColumnFormat: ['','','','','','','','','','','','','','','','','','','','','','','','','','',''],
                                ReturnSumColumn: ['','','','','','','','','','','','','','','','','','','','','','','','','','',''],
                                ColumnLookup: [],
                                ListLookup: []
                            }}
                            ArrayStyleRow={{
                                Column: ['Status','Blocked'],
                                Logic: ['=','='],
                                ValueLogic: [104,1],
                                Style: ['trDeleted','trDeleted']
                            }}
                        /> 
                        
                    </div>
                    <div className="flex flex-wrap w-screen items-center">
                        <div className='flex ml-auto'>
                            <Pagination type={0} HandlerPagination={HandlerPagination} listpage={{ Listtype: 0, List: listDef, ListRecord: ListRecord, frRecord: frRecord, toRecord: toRecord, PageF: PageF }} params={{ bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "" }} />
                        </div>
                    </div>
                </div>
            ) : (null)}
            {showModal === true && showNotic === false ? (
                <>
                    <div className="modal" id="md1">
                        <div className="modaldiv2_2">
                            {ReturnModal()}
                        </div>
                    </div>
                    <div className="opacity-30 fixed inset-0 z-40 bg-black"></div>
                </>
            ) : (null)}
            {showNotic === true ? (
                <>
                    <div className="modal" id="md2">
                        <div className="modaldiv2">
                            {ReturnNotic()}
                        </div>
                    </div>
                    <div className="classnotic opacity-30 fixed inset-0 z-40 bg-black"></div>
                </>
            ) : (null)}
            {loading === true && showModal === false && showNotic === false ? (
                <Loading />
            ) : (null)}
        </div>
    );
}

