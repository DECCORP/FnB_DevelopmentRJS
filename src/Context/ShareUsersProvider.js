import { createContext, useContext, useEffect, useState } from "react";
import RequirementDocumentService from "../Services/RequirementDocument.service";
import { useLocation } from "react-router-dom";

const ShareUsersContext = createContext();

const ShareUsersProvider = ({ children, requirementDoc, trigger }) => {
    const { id, pw } = useLocation().state.params.tb[0];
    const [shareUsersList, setShareUsersList] = useState([]);
    const [shareUsersListTrigger, setShareUsersListTrigger] = useState(null);

    const getShareUsersList = async (idsql, pwsql, report) => {
        const list = await RequirementDocumentService.getListShareUser({
            idsql,
            pwsql,
            requirement: report,
        });
        setShareUsersList(list);
    }

    useEffect(() => {
        getShareUsersList(id, pw, requirementDoc);
    }, [requirementDoc.RowID, shareUsersListTrigger, trigger])

    return (
        <ShareUsersContext.Provider value={{ shareUsersList, setShareUsersList, setShareUsersListTrigger }}>
            {children}
        </ShareUsersContext.Provider>
    );
};

const useShareUsersContext = () => {
    return useContext(ShareUsersContext);
};

export { useShareUsersContext, ShareUsersProvider };