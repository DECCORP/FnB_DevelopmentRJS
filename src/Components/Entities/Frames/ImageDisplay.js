import {useEffect, useRef, useState} from 'react';
import HeaderPage from '../../Views/Menu/HeaderPage';


export default function ImageDisplay(props) {
    //const codemenu = props.codemenu; 
    //const scrname = props.scrname;  
    // // const [UserRoles] = useState(props.data.UserRoles);  
    // // const [MenuRoles,setMenuRoles] = useState([]);
    // const [idsql] = useState(props.data.tb[0].id);
    // const [pwsql] = useState(props.data.tb[0].pw);
    // const [PageRecord] = useState(props.data.tb[0].PageRecord);
    // const [userID] = useState(props.data.tb[0].UserID);
    // //const [UserRoles] = useState(props.data.UserRoles);
    // // const [userPWD] = useState(props.data.tb[0].MasterTable9);
    // // const [FolderUploaded] = useState(props.data.tb[0].FolderUploaded);
    // // const [URLDownload] = useState(props.data.tb[0].URLDownload);
    // // const [URLUploadFile] = useState(props.data.tb[0].PathFTPUpload);
    // // const [PathFTPUpload] = useState(props.data.tb[0].PathFTPUpload);
    // // const [URLUploadMultiFile] = useState(props.data.tb[0].URLUploadMultiFile);
    // // const [ServiceRespCtrFilter] = useState(props.data.tb[0].PathFTPUpload);
    // // const [DefaultTicket] = useState(props.data.tb[0].DefaultTicket);
    // // const [TicketFileUpload] = useState(props.data.tb[0].TicketFileUpload);
    // // const [Employee] = useState(props.data.tb[0].EmployeeNo);
    // const [srcOrder] = useState(props.data.tb[0].SourceCode);
    // const [resOrder] = useState(props.data.tb[0].ResponsibilityCenter);
    // const [userRole] = useState(props.data.tb[0].UserID+ "|" + props.data.tb[0].Role);
    // const [Adminstrator] = useState(props.data.tb[0].Adminstrator);
    // const [sessionlog] = useState(props.data.tb[0].sessionlog);
    // const [SRT] = useState(props.data.tb[0].SystemRequestTime);
    // const [SRL] = useState(props.data.tb[0].SystemRequestLogin);
    // const [URLAPI] = useState(AccessData.getURLAPI());
    // const [locationOrder] = useState(props.data.tb[0].LocationCode);
    //const [employeeName] = useState(props.data.tb[0].EmployeeName);
    // const [PathCopyFrom] = useState(props.data.tb[0].MobilePathCopyFrom);
    // const [PathCopyTo] = useState(props.data.tb[0].MobilePathCopyTo);
    // const [PathUpload] = useState(props.data.tb[0].MobilePathUpload);
    // const [PathExport] = useState(props.data.tb[0].MobilePathExport); 
    const [filter, setFilter] = useState({
        URLFile: "",
        FolderFile: "",
        StringFileName: null,
    });
    //const [loading, setLoading] = useState(false);
    
    const imgRef = useRef(null);
    const [size, setSize] = useState({ width: 0, height: 0 });
    const handleImageLoad = () => {
        const img = imgRef.current;
        if (img) {
            const isLarge = img.naturalWidth > 1100 || img.naturalHeight > 700;
            const scale = isLarge ? 0.5 : 1;

            setSize({
                width: img.naturalWidth * scale,
                height: img.naturalHeight * scale,
            });
        }
    };

    useEffect(() => {   
        (async () => {   
            let url1 = "";
            if (props.data && props.data.tb[0]) {
                url1 = props.data.tb[0].URLUploadFile;
            }
            let folder = "";
            let filename = "";
            if (props.sessions && props.sessions.session2) {
                let f = props.sessions.session2.split("&");
                if (f.length === 2) {
                    folder = f[0];
                    filename = f[1];
                }
            }
            setFilter((pre) => ({
                ...pre,
                URLFile: url1,
                FolderFile: folder,
                StringFileName: filename.split(/[;,\|]/),
            }));
        })();
    }, [props.sessions]);
    return(
        <div className="flex flex-wrap h-full w-full bg-transparent bg-cover py-1 px-1">
            <div className='w-screen flex hover:underline hover:underline-offset-1'>
                <div className="w-full flex">
                    <HeaderPage type={props.Headertype?props.Headertype:0} scrname={"Hình ảnh"} handler={props.handler} Hide={props.HideHeaderPage?props.HideHeaderPage:0} />
                </div>
            </div>
            {filter.StringFileName !== null && filter.StringFileName?.length > 0 && (
                <div className='flex flex-row flex-wrap w-full bg-white items-start justify-start h-[calc(100vh-90px)] overflow-x-auto py-1 px-1'>
                    {filter.StringFileName.map((name, index) => {
                        let urlfile = filter.URLFile + "/" + filter.FolderFile + "/" + name;
                        return (
                            <img src={`${urlfile}`} alt={name} key={index} ref={imgRef} className={`object-contain m-1`} width={size.width} height={size.height} onLoad={handleImageLoad} />
                        );
                    })}
                </div>
            )}
        </div>
    );
}

