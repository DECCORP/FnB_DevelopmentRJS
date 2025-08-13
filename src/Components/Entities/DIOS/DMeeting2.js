import React, { useEffect, useState } from 'react';
import moment from 'moment';
import { debounce } from 'lodash';
import AccessData from '../../../AccessData/AccessData';
import { Filter, InputContainer } from '../../Container';
import * as Icons from "react-icons/bs";
import * as IconsMd from "react-icons/md"
import { Tab, TabHeader, TabBody } from '../../Container/TabView';
import { Loading, Notic, Label, Input, ToggleCard, SelectList } from '../../Common';
import { getCurrentDate, getEndOfMonth } from '../../Helpers/filterHelpers';
import MeetingsDate from '../../Common/MeetingsDate';
import { SeatMap, PollingList, Participants, DocumentContainer } from "../../EntityDetails/DMeeting2"
import { InformationDetail } from '../../EntityDetails/DMeeting2/InformationDetail';
import HeaderPage from '../../Views/Menu/HeaderPage';

export default function DMeeting2(props) {
    const codemenu = props.codemenu;
    const scrname = props.scrname;
    const [UserRoles] = useState(props.data.UserRoles);
    const [MenuRoles, setMenuRoles] = useState([]);
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    const [Adminstrator] = useState(props.data.tb[0].Adminstrator);

    const [userID] = useState(props.data.tb[0].UserID);

    const [Tabview, setTabview] = useState('g');
    const [loading, setLoading] = useState(true);
    const [notic, setNotic] = useState(null);

    // filter states
    const [filters, setFilters] = useState({
        FFFromDate: getCurrentDate(),
        FFToDate: getEndOfMonth(),
        UserID: Adminstrator === 1 ? "%" : userID,
        Status: "",
    });

    const handleSelectFilter = (name, value) => {
        setFilters((pre) => ({
            ...pre,
            [name]: value ? value : '',
        }));
    };

    const [groupedMeetings, setGroupedMeetings] = useState({});

    const [itemSelect, setItemSelect] = useState({});

    const ResetValueColumn = () => {//
        if(Tabview==="g"){
            setItemSelect([]);
        }
    }

    const groupListMeeting = (list) => {
        const sortedMeetings = list.sort((a, b) => new Date(a.StartingDate) - new Date(b.StartingDate));

        const groupedMeetingsObj = sortedMeetings.reduce((acc, meeting) => {
            const date = moment(meeting.StartingDate).format('DD-MM-YYYY');
            if (!acc[date]) {
                acc[date] = [];
            }
            acc[date].push(meeting);
            return acc;
        }, {})

        setGroupedMeetings(groupedMeetingsObj);
    }

    const GetListDef = async () => {
        setLoading(true);
        // setTextSearch('');

        let strSQL = `select DISTINCT a.[Code] [Code], 
        a.[Name] [Name], 
        a.[HostCode] [HostCode], 
        a.[TurnNumber],
        a.[StartingDate] [StartingDate], 
        a.[EndingDate] [EndingDate], 
        a.[LocationCode] [LocationCode], 
        DD.[Name] [NameLocation],
        a.[Type] [Type], 
        DT.[Description] [DescriptionT],
        a.[Ref] [Ref], 
        a.[FinishDate] [FinishDate], 
        a.[QRCode] [QRCode], 
        a.FileName, 
        a.[Blocked] [Blocked], 
        a.[Status] [Status], 
        DS.[Description] [DescriptionS],
        a.[LastDateModified] [LastDateModified], 
        a.[LastUserModified] [LastUserModified], 
        a.[LoginID] [LoginID],
        a.RowID
        from [DMeeting] a
        left join [DMeetingLine] DML ON a.Code = DML.Code
        left join DataIntLookup DT on DT.[Code] = a.[Type] 
        left join DataIntLookup DS on DS.[Code] = a.[Status] 
        left join DMeetingDepartment DD on DD.Code = a.[LocationCode]
        where DT.YourReference = 'DMeetType' and DT.[Type] = 68 and DS.YourReference = 'meeting' and DS.[Type] = 72 
        AND a.[StartingDate] >= '${moment(filters.FFFromDate).format("YYYY-MM-DD")} 0:0:0'
        AND '${moment(filters.FFToDate).format("YYYY-MM-DD")} 23:59:59:999' >= a.[StartingDate]
        AND a.[LoginID] LIKE N'${AccessData.IsDBNULL(`%${filters.UserID}%`, "%")}'
        AND a.Status = ${filters.Status}
        ORDER BY a.[RowID];
        `;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let list = h.value[0];
            // let fp = 0;
            // if (p <= 1) { fp = 0; setPageF(1); } else { fp = p - 1; setPageF(p); }
            // let list2 = list.filter((item, i) => (i >= fp * PageRecord && i < PageRecord * p));
            // setListDef(list);
            // setListDefFilter(list2);

            //Grouped Meetings
            if (list) {
                groupListMeeting(list);
            }

            // setListRecord(list.length);
            // setFrRecord(parseInt((fp * PageRecord) + 1));
            // let tr = parseInt(PageRecord * p);
            // if (tr > list.length) { tr = list.length; }
            // setToRecord(tr);
        }
        setLoading(false);
    }

    const OpenDetail = async (meeting) => {
        // if (itemSelect) {
        //      setItemSelect(itemSelect);
        //     setTabview("d");
        // }
        setItemSelect(meeting);
        setTabview("d");
    }

    const handleChangeFilter = (e) => {
        const { name, value } = e.target;
        setFilters(pre => ({
            ...pre,
            [name]: value,
        }))
    }

    const handleSubmitFilter = async () => {
        try {
            await GetListDef();
            ResetValueColumn();
            return { status: "success" };
        } catch (err) {
            console.log(err);
        }
    }

    useEffect(() => {
        GetListDef();
        let t = AccessData.CheckRolesUser(UserRoles, codemenu);
        setMenuRoles(t[0]);
        // window.addEventListener('keydown', e => {
        //     // if (e.key === 'Escape') {
        //     //     setItemSelect([]);
        //     // }
        // });
    }, []);


    return (
        <div className="flex flex-wrap h-full w-full bg-transparent bg-cover py-1 px-1">
            <div className="w-screen h-7 flex cursor-pointer hover:underline hover:underline-offset-1">
                {/* <Icons.BsArrowLeft
                    className="self-center mr-2"
                    size={16}
                    onClick={() => {
                        props.handler("", -1);
                    }}
                />
                <p className="self-center font-medium">{scrname}</p> */}
                <div className="w-full h-7 flex">
                    <HeaderPage type={0} scrname={scrname} handler={props.handler} />
                </div>
            </div>
            {Tabview === "g" &&
                (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                <Tab>
                    <TabHeader>
                        <div
                            className="divbutonH bg-[#0F3ED5]"
                            title="Reload dữ liệu"
                            onClick={debounce(() => {
                                GetListDef();
                            }, 500)}
                        >
                            <Icons.BsArrowClockwise size={18} color="#fff" />
                        </div>
                        {/* {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1) ? (
                            <AddDMeeting
                                idsql={idsql}
                                pwsql={pwsql}
                                ResetValueColumn={ResetValueColumn}
                                GetListDef={GetListDef}
                                PageF={PageF}
                                userID={userID}
                            />
                        ) : (null)}
                        {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                            <UpdateDMeeting
                                idsql={idsql}
                                pwsql={pwsql}
                                ResetValueColumn={ResetValueColumn}
                                GetListDef={GetListDef}
                                PageF={PageF}
                                itemSelect={itemSelect}
                                setNotic={setNotic}
                                userID={userID}
                            />
                        ) : (null)}
                        {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1) ? (
                            <DeleteDMeeting
                                itemSelect={itemSelect}
                                idsql={idsql}
                                pwsql={pwsql}
                                GetListDef={GetListDef}
                                ResetValueColumn={ResetValueColumn}
                                PageF={PageF}
                                setNotic={setNotic}
                            />
                        ) : (null)}
                        {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 ||
                            parseInt(MenuRoles.Read) === 1) ? (
                            <div
                                className="divbutonH bg-[#0F3ED5]"
                                title="Xem thông tin"
                                onClick={() => {
                                    OpenDetail();
                                }}
                            >
                                <Icons.BsInfo size={20} color="#fff" />
                            </div>
                        ) : null} */}
                        <div className="flex ml-auto">
                            {/* <TextSearch1 value={textSearch} onChange={searchListDef} /> */}
                            <Filter
                                handleFilter={handleSubmitFilter}
                            >
                                <InputContainer type="filter">
                                    <div className="md:w-1/3">
                                        <Label name='Từ Ngày' right />
                                    </div>
                                    <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                                        <div className="relative mt-auto">
                                            <Input id='FFFromDate' name='FFFromDate' type="date" value={filters.FFFromDate} onChange={handleChangeFilter} readOnly={Adminstrator !== 1} />
                                        </div>
                                    </div>
                                </InputContainer>
                                <InputContainer type="filter">
                                    <div className="md:w-1/3">
                                        <Label name='Đến Ngày' right />
                                    </div>
                                    <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                                        <div className="relative mt-auto">
                                            <Input id='FFToDate' name='FFToDate' type="date" value={filters.FFToDate} onChange={handleChangeFilter} />
                                        </div>
                                    </div>
                                </InputContainer>
                                <InputContainer type="filter">
                                    <div className="md:w-1/3">
                                        <Label name='Người tham dự' right />
                                    </div>
                                    <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                                        <div className="relative mt-auto">
                                            <Input id='UserID' name='UserID' value={filters.UserID} onChange={handleChangeFilter} readOnly={Adminstrator !== 1} />
                                        </div>
                                    </div>
                                </InputContainer>

                                <InputContainer type="filter">
                                    <div className="md:w-1/3">
                                        <Label name='Trạng thái' right />
                                    </div>
                                    <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                                        <div className="relative mt-auto">
                                            <SelectList
                                                name="Status"
                                                value={filters.Status}
                                                onChange={handleSelectFilter}
                                                loading={setLoading}
                                                idsql={idsql}
                                                pwsql={pwsql}
                                                strSQL="SELECT Code, Description FROM DataIntLookup WHERE YourReference = 'meeting' and [Type] = 72"
                                                showSearch
                                                allowClear
                                            />
                                        </div>
                                    </div>
                                </InputContainer>
                            </Filter>
                        </div>
                    </TabHeader>
                    <TabBody>
                        {
                            Object.keys(groupedMeetings).length > 0 ? Object.keys(groupedMeetings).map((mDate) => {
                                return (
                                    <MeetingsDate key={mDate} mDate={mDate} onOpenDetail={OpenDetail} meetingOfDay={groupedMeetings[mDate]} />
                                );
                            }) : <span className='block text-center font-semibold'>Không có cuộc họp nào.</span>
                        }
                    </TabBody>
                </Tab>
            ) : null
            }
            {Tabview === "d" &&
                (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                <div className=" bg-stone-100 min-h-[600px] overflow-x-hidden p-1">
                    <div className="w-screen cursor-pointer">
                        <div className='flex w-full'>
                            <div className='flex flex-wrap w-1/12'>
                                <div className='divbutonH bg-[#fc0b03] hover:bg-[#c20600]' title='Đóng tab' onClick={() => { setTabview("g"); ResetValueColumn(); }}>
                                    <IconsMd.MdClose size={16} color='#fff' />
                                </div>
                            </div>
                            {/* <div className='flex flex-wrap w-11/12 px-1 justify-center'>
                                <div className='divbutonAct bg-[#0F3ED5]' title='Thực hiện tạo mã QR Code cho cuộc họp, hội nghị' onClick={debounce(() => { CreateQRCodeImageMeeting(itemSelect.Code); }, 2000)}>
                                    <IconsIO5.IoQrCodeSharp size={16} color='#fff' />
                                </div>
                            </div> */}
                        </div>
                    </div>
                    <ToggleCard Icon={Icons.BsCardChecklist} title="Thông tin cuộc họp, hội nghị" openDefault >
                        <div className='flex flex-wrap items-center mb-1'>
                            <InformationDetail itemSelect={itemSelect} />
                        </div>
                    </ToggleCard>

                    {/* <ToggleCard Icon={BiSolidUserAccount} title="Danh sách người tham dự">
                        <Participants idsql={idsql} pwsql={pwsql} setLoading={setLoading} DMeetingCode={itemSelect.Code} />
                    </ToggleCard> */}
                    <Participants idsql={idsql} pwsql={pwsql} setLoading={setLoading} DMeetingCode={itemSelect.Code} />

                    <SeatMap DMeetingCode={itemSelect.Code} LocationCode={itemSelect.LocationCode} idsql={idsql} pwsql={pwsql} userID={userID} setLoading={setLoading} />

                    <Participants idsql={idsql} pwsql={pwsql} setLoading={setLoading} DMeetingCode={itemSelect.Code} checkIn={true} />

                    <DocumentContainer DMeetingCode={itemSelect.Code} />

                    <PollingList idsql={idsql} pwsql={pwsql} userID={userID} setLoading={setLoading} DMeetingCode={itemSelect.Code} />


                    {/* DMeetingLine */}
                    {/* <TabSection>
                        <DMeetingLine idsql={idsql}
                            pwsql={pwsql}
                            PageRecord={PageRecord}
                            MenuRoles={MenuRoles}
                            setLoading={setLoading}
                            docNo={itemSelect.Code}
                            userID={userID}
                        />
                    </TabSection> */}

                    {/* DMeetingDocumentEntry */}
                    {/* <TabSection>
                        <DMeetingDocumentEntry
                            idsql={idsql}
                            pwsql={pwsql}
                            PageRecord={PageRecord}
                            MenuRoles={MenuRoles}
                            setLoading={setLoading}
                            docDMeeting={itemSelect.Code}
                            statusDMeeting={itemSelect.Status}
                            userID={userID}
                            setNotic={setNotic}
                        />
                    </TabSection> */}
                    {/* <TabSection>
                        <DMeetingVote
                            idsql={idsql}
                            pwsql={pwsql}
                            PageRecord={PageRecord}
                            MenuRoles={MenuRoles}
                            UserRoles={UserRoles}
                            setLoading={setLoading}
                            docNo={itemSelect.Code}
                            userID={userID}
                            setNotic={setNotic}
                        />
                    </TabSection> */}
                </div>
            ) : null
            }
            {loading === true ? <Loading /> : null}
            {
                notic?.result ? (
                    <>
                        <div className="modal" id="md1">
                            <div className="modaldiv2">
                                <Notic
                                    type={0}
                                    title={notic.result === "success" ? "Thành công" : "Lỗi"}
                                    content={notic.message}
                                    typeW={notic.result === "success" ? "s" : "e"}
                                    clear={() => setNotic(null)}
                                />
                            </div>
                        </div>
                        <div className="opacity-30 fixed inset-0 z-40 bg-black"></div>
                    </>
                ) : null
            }
        </div >
    );
}
