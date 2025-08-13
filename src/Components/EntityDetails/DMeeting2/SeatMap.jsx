import { useEffect, useState } from "react";
import AccessData from "../../../AccessData/AccessData";
import Annotation from "../../Common/Annotation";
import { ToggleCard } from "../../Common";
import * as Icons from "react-icons/bs";

const w = 20;
const h = 20;
const arrayRows = Array.from({ length: h }, (_, index) => index + 1);
const arraySeats = Array.from({ length: w }, (_, index) => index + 1);

function SeatMap({
  DMeetingCode,
  LocationCode,
  idsql,
  pwsql,
  userID,
  setLoading,
}) {
  const [seatList, setSeatList] = useState([]);
  const [listDMeetingLine, setListDMeetingLine] = useState([]);

  const GetSeatList = async () => {
    setLoading(true);
    const strSQL = `SELECT RowID, DocumentNo, Code, Name, [Index], LastDateModified, LastUserModified, LoginID 
    FROM DepartmentStructureLine WHERE DocumentNo = (
      SELECT DMD.StructureCode
      FROM DMeetingDepartment DMD LEFT JOIN DMeeting D ON D.LocationCode = DMD.Code
      WHERE D.LocationCode = '${LocationCode}' AND D.Code = '${DMeetingCode}')`;

    let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
    if (h) {
      setSeatList(h.value[0]);
    }
    setLoading(false);
  };

  const GetListDMeetingLine = async () => {
    setLoading(true);
    const strSQL = `Select a.[Code] [Code], 
    a.[UserID] [UserID], 
    a.[LocationCode] [LocationCode], 
    a.RowID 
    from [DMeetingLine] a
    left join DataIntLookup DL on DL.Code = a.[OrganizationLevel] and DL.[Type] = 70
    left join DataIntLookup DP on DP.Code = a.[Position] and DP.[Type] = 73 
    left join [User Setup] U on U.[User ID] = a.[UserID] 
    Where a.[Code] = N'${DMeetingCode}' Order By a.RowID`;

    let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
    if (h) {
      setListDMeetingLine(h.value[0]);
    }
    setLoading(false);
  };

  useEffect(() => {
    GetSeatList();
    GetListDMeetingLine();
  }, []);

  return (
    <ToggleCard Icon={Icons.BsDiagram3} title="Sơ đồ cuộc họp, hội nghị">
      <div className="w-full mt-4 flex flex-col items-center gap-4 ">
        <Annotation />
        <hr className="w-48 my-2 md:my-4 h-1 mx-auto bg-gray-100 border-0 rounded dark:bg-gray-700"></hr>
        {arrayRows.map((rowIndex) => (
          <div key={rowIndex} className="flex flex-nowrap flex-row gap-2 mb-2">
            {arraySeats.map((element) => {
              const divIndex = (rowIndex - 1) * w + element;
              const seatIndex = seatList.findIndex(
                (item) => item.Index === divIndex // compare seatIndex and div number
              );

              let status = "";
              // seat can be selected
              if (seatIndex !== -1) {
                status = "active";
                // seat have been selected
                const seatSelectedIndex = listDMeetingLine.findIndex(
                  (item) => item.LocationCode === seatList[seatIndex].Code
                );

                if (seatSelectedIndex !== -1) {
                  status = "selected";
                  if (listDMeetingLine[seatSelectedIndex].UserID === userID) {
                    status = "select";
                  }
                }
              }
              return (
                <div
                  key={element}
                  className={`flex items-center justify-center cursor-pointer w-6 h-6 rounded-md ${
                    status === "active"
                      ? "bg-[#d6efff] border border-[#ccebff] text-xs text-[#bbc0c4] hover:bg-[#ffe6e7]"
                      : status === "selected"
                      ? "bg-[#dbdbdb] border border-[#bababa] text-[#fff] text-xs"
                      : status === "select" //selecting
                      ? "bg-red-600 text-slate-50  text-xs"
                      : "bg-[#fff] border border-solid border-[#fff]"
                  }`}
                >
                  {status !== "" ? seatList[seatIndex].Name : null}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </ToggleCard>
  );
}

export default SeatMap;
