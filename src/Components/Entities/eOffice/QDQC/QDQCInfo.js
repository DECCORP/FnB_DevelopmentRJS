import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import moment from "moment";
import { Row as RowAntd, Col } from "antd";
import {
    IoIosLogOut,
    IoMdAdd,
    IoMdPersonAdd,
} from "react-icons/io";
import { SidebarHeader } from "../../../Common/Sidebar";
import RowInfo from "../../../Common/RowInfo";
import RDInfoDetail from "../../../Container/RDInfoDetail";
import FileHelper from "../../../Helpers/fileHelper";
import AddRequirementDocumentRelated from "../../../Features/RequirementDocumentRelated/AddRequirementDocumentRelated";
import RemoveRequirementDocumentRelated from "../../../Features/RequirementDocumentRelated/RemoveRequirementDocumentRelated";
import ShareUsers from "../../../Features/eOffice/ShareRequirementDocument/ShareUsers";
import RequirementDocumentService from "../../../../Services/RequirementDocument.service";

function QDQCInfo({ qdqc }) {
    const [isOpenSidebar, setIsOpenSidebar] = useState(true);
    const [relatedList, setRelatedList] = useState([]);
    const [shareUsersList, setShareUsersList] = useState([]);
    const [shareUsersListTrigger, setShareUsersListTrigger] = useState(null);
    const location = useLocation();
    const { URLUploadFile, id, pw } = useLocation().state.params.tb[0];
    let fileName = FileHelper.RemoveTimeStamp(qdqc.MainDocument);
    const getListRelated = async (idsql, pwsql, relatedList) => {
        const list = await RequirementDocumentService.getListRelated({
            idsql,
            pwsql,
            relatedList,
        });

        setRelatedList(list);
    }
    const getShareUsersList = async (idsql, pwsql, qdqc) =>{
        const list = await RequirementDocumentService.getListShareUser({
            idsql,
            pwsql,
            requirement: qdqc,
        });
        setShareUsersList(list);
    }
    useEffect(() => {
        getListRelated(id, pw, qdqc.RelatedRequirementDocuments);
        getShareUsersList(id, pw, qdqc);
    }, [qdqc.RowID, shareUsersListTrigger])
    //console.log(shareUsersList);
    return (
        <RowAntd>
            <Col span={isOpenSidebar ? 16 : 24}>
                <RDInfoDetail
                    title="Chi tiết phiếu yêu cầu"
                    isOpen={isOpenSidebar}
                    onOpen={() => setIsOpenSidebar(true)}
                >
                    <RowInfo title="Tiêu đề:" value={qdqc.Title} />
                    <RowInfo title="Mô tả:" value={qdqc.Description} />
                    <RowInfo title="Tài liệu chính:" value={fileName} valueHighlight />
                    <div>
                        <iframe
                            title="mainDocument"
                            className="w-full h-[1000px]"
                            src={`${URLUploadFile}Files/${qdqc.MainDocument}`}
                            //frameBorder="0"
                        ></iframe>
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
                            <RowInfo title="Số, Ký hiệu:" value={qdqc.No} bottomLine />
                            <RowInfo title="Trạng thái:" value={<span className="inline-block px-2 py-1 rounded-lg bg-green-700 text-[#fff]">{qdqc.DescriptionD}</span>} bottomLine />
                            <RowInfo title="Loại:" value={qdqc.RequirementTypeD} bottomLine />
                            <RowInfo title="Người trình:" value={qdqc.RequesterID} bottomLine />
                            <RowInfo
                                title="Ngày tạo:"
                                value={moment(qdqc.PostingDate).format("DD/MM/yyyy - HH:mm")}
                                bottomLine
                            />
                        </div>
                    </div>

                    <div>
                        <SidebarHeader title="Phiếu yêu cầu liên quan">                           
                            <AddRequirementDocumentRelated
                                report={qdqc}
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
                                            <RemoveRequirementDocumentRelated requirementDocument={qdqc}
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
                            requirementDoc={qdqc}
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



export default QDQCInfo;