import { useState,useEffect } from "react";
import { useLocation } from "react-router-dom";
import moment from "moment";
import { Row as RowAntd, Col,Tag } from "antd";
import {
    IoIosLogOut,
    IoMdAdd,
    IoMdPersonAdd,
} from "react-icons/io";
import { SidebarHeader } from "../../../Common/Sidebar";
import RowInfo from "../../../Common/RowInfo";
//import RowInfo2 from "../../../Common/RowInfo2";
import RDInfoDetail from "../../../Container/RDInfoDetail";
import FileHelper from "../../../Helpers/fileHelper";
import AddRequirementDocumentRelated from "../../../Features/RequirementDocumentRelated/AddRequirementDocumentRelated";
import RemoveRequirementDocumentRelated from "../../../Features/RequirementDocumentRelated/RemoveRequirementDocumentRelated";
import RequirementDocumentService from "../../../../Services/RequirementDocument.service";
import ShareUsers from "../../../Features/eOffice/ShareRequirementDocument/ShareUsers";
function Info({ report ,GetListDef}) {
    const [isOpenSidebar, setIsOpenSidebar] = useState(true);
    const location = useLocation();
    const {URLUploadFile, id, pw } = useLocation().state.params.tb[0];
    let fileName = FileHelper.RemoveTimeStamp(report.MainDocument);
    const [relatedList, setRelatedList] = useState([]);
    const [shareUsersList, setShareUsersList] = useState([]);
    const [shareUsersListTrigger, setShareUsersListTrigger] = useState(null);

    const getColorTag = (status) => {
        let color;
        switch (status) {
            case 0: color = "#5eead4"; break;
            case 1: color = "#fde047"; break;
            case 2: color = "#2563eb"; break;
            case 5: color = "#7dd3fc"; break;
            case 6: color = "#fca5a5"; break;
            case 404: color = "#d1d5db"; break;
            default: color = "";
        }

        return color;
    }
    //console.log(relatedList)
    
    const getListRelated = async (idsql, pwsql, relatedList) => {
        const list = await RequirementDocumentService.getListRelated({
            idsql,
            pwsql,
            relatedList,
        });

        setRelatedList(list);
    }
    const getShareUsersList = async (idsql, pwsql, report) => {
        const list = await RequirementDocumentService.getListShareUser({
            idsql,
            pwsql,
            requirement: report,
        });
        setShareUsersList(list);
    }
    useEffect(() => {
        //GetListDef
        getShareUsersList(id, pw, report);
        getListRelated(id, pw, report.RelatedRequirementDocuments);
    }, [report.RowID,shareUsersListTrigger])
    return (
        <RowAntd>
            <Col span={isOpenSidebar ? 16 : 24}>
                <RDInfoDetail
                    title="Chi tiết phiếu yêu cầu"
                    isOpen={isOpenSidebar}
                    onOpen={() => setIsOpenSidebar(true)}
                >
                    <RowAntd>
                        <Col span={12}>
                            {/* <RowInfo2 title="Tên văn bản:" value={report.DocumentName} />
                            <RowInfo2 title="Trích yếu:" value={report.Abstract} />
                            <RowInfo2 title="CBLĐ phê duyệt:" value={report.Approver} />
                            <RowInfo2 title="Cơ quan/Nơi nhận văn bản:" value={report.Destination} />
                            <RowInfo2 title="Tài liệu chính:" value={fileName} valueHighlight /> */}
                        </Col>
                        <Col span={12}>
                            {/* <RowInfo2 title="Ngày văn bản:" value={moment(report.dDocumentDate).format("DD/MM/yyyy")} /> */}
                            <div style={{ marginTop: "40px" }}> 
                                {/* <RowInfo2 title="CBLĐ ký văn bản:" value={report.Signer} /> */}
                            </div>
                        </Col>
                    </RowAntd>
                    <div>
                        {report.MainDocument ? (
                            <object
                                data={`${URLUploadFile}Files/${report.MainDocument}`}
                                width="100%"
                                height="1000px"
                                aria-label="Tờ trình"
                            ></object>
                        ) : (
                            <div className="text-center text-red-500">Chưa có tài liệu chính.</div>
                        )}
                    </div>
                </RDInfoDetail>
            </Col>
            <Col span={isOpenSidebar ? 8 : 0}>
                <div className="border-2 rounded-lg overflow-hidden">
                    <div>
                        <SidebarHeader title="Thông tin chung">
                            <button onClick={() => setIsOpenSidebar(false)}>
                                <IoIosLogOut />
                            </button>
                        </SidebarHeader>
                        <div>
                            <RowInfo title="Số, Ký hiệu:" value={report.No} bottomLine />
                            <RowInfo
                                title="Trạng thái:"
                                value={<Tag color={getColorTag(report.Status)}>{report.bStatus}</Tag>}
                                bottomLine
                            />
                            <RowInfo title="Loại:" value={report.RequirementTypeDesc} bottomLine />
                            <RowInfo title="Người trình:" value={report.RequesterID} bottomLine />
                            <RowInfo
                                title="Ngày tạo:"
                                value={moment(report.PostingDate).format("DD/MM/yyyy - HH:mm")}
                                bottomLine
                            />
                        </div>
                    </div>
                    <div>
                    <SidebarHeader title="Phiếu yêu cầu liên quan">
                    <AddRequirementDocumentRelated
                        report={report}
                        relatedList={relatedList}
                        onAddRelated={setRelatedList}
                    />
                </SidebarHeader>
                {relatedList.length > 0
                    ? <>
                        {relatedList.map(item =>
                            <div
                                key={item.No}
                                className="flex justify-between items-center p-2 border-b-2 cursor-pointer hover:text-blue-500"
                            >
                                <div>
                                    <span className="pr-2">{item.No}</span>
                                    <span>{item.Title}</span>
                                </div>
                                <div>
                                    {/* <button className="hover:bg-stone-300 hover:text-[#fff] rounded-2xl">
                                                <AiOutlineMinus />
                                            </button> */}
                                    <RemoveRequirementDocumentRelated requirementDocument={report}
                                        relatedList={relatedList}
                                        setRelatedList={setRelatedList}
                                        itemRemove={item}
                                    />
                                </div>
                            </div>
                        )}
                    </>
                    : <div className="p-2">Không có phiếu liên quan.</div>}
                    </div>
                    <div>
                    <SidebarHeader title="Chia sẻ với">
                            <ShareUsers 
                            requirementDoc={report}
                            shareUsersList={shareUsersList}
                            setShareUsersList={setShareUsersList}
                            setShareUsersListTrigger={setShareUsersListTrigger}

                            />
                        </SidebarHeader>
                        {shareUsersList.length > 0 ? 
                        <>
                        {shareUsersList.map(item => 
                            {return item.Role === 1 ? <div
                                key={item.UserID}
                                className="flex justify-between items-center p-2 border-b-2 cursor-pointer hover:text-blue-500"
                            >
                                <div>
                                    <span className="pr-2">{item.UserID}</span>
                                    {/* <span>{item.Role}</span> */}
                                </div>
                            </div> : null}
                        )}
                        </> : <div className="p-2">Không có người chia sẻ.</div>}
                        <div className="p-2"></div>
                    </div>
                </div>
            </Col>
        </RowAntd>
    );

}


function SideBarContainer({ report, children, onClose }) {
    return (
        //
        <div className="border-2 rounded-lg overflow-hidden">
            <div>
                <SidebarHeader title="Thông tin chung">
                    <button onClick={() => onClose()}>
                        <IoIosLogOut />
                    </button>
                </SidebarHeader>
                <div className="">{children}</div>
            </div>

            <div>
                <SidebarHeader title="Phiếu yêu cầu liên quan">
                    <button className="flex items-center">
                        <IoMdAdd /> Thêm
                    </button>
                </SidebarHeader>
                <div className="p-2">Không có phiếu liên quan.</div>
            </div>

            <div>
                <SidebarHeader title="Chia sẻ với">
                    <button className="flex items-center">
                        <IoMdPersonAdd /> Chọn
                    </button>
                </SidebarHeader>
                <div className="p-2"></div>
            </div>
        </div>
    );
}



export default Info;