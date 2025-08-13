import { createContext, useContext, useState } from "react";
import { Loading, Notic } from "../Components/Common";


const AppContext = createContext();

const AppProvider = ({ children }) => {
    const [loading, setLoading] = useState(false);
    const [notic, setNotic] = useState(null);
    //const [par, setPar] = useState(null);
    let title, typeW;
    switch (String(notic?.result).toLocaleLowerCase()) {
        case "success" || "s":
            title = "Success";
            typeW = "s"
            break;
        case "warning" || "w":
            title = "Warning";
            typeW = "w"
            break;
        case "error" || "e":
            title = "Error";
            typeW = "e"
            break;
        default:
            title = notic?.result;
            typeW = ""

    }

    return (
        <>
            <AppContext.Provider value={{ setLoading, setNotic }}>
                {children}
            </AppContext.Provider>

            {loading === true ? <Loading /> : null}

            {notic?.result ? (
                <Notic
                    type={0}
                    title={title}
                    content={notic.message}
                    typeW={typeW}
                    clear={() => setNotic(null)}
                />
            ) : null}
        </>
    );
};

const useAppContext = () => {
    return useContext(AppContext);
};

export { useAppContext, AppProvider };