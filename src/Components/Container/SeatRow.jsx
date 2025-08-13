import { useContext } from "react";
import { SeatListContext } from "../Entities/DIOS/DepartmentStructureLine";
import Seat from "./Seat";
import SeatPicker from "./SeatPicker";

function SeatRow({
  rowIndex,
  length,
  listDMeetingLine,
  setItem,
  LocationCode,
  seatCode, // seat is selecting
  type,
}) {
  const { seatList } = useContext(SeatListContext);
  const arraySeats = Array.from({ length }, (_, index) => index + 1);

  return (
    <div className="flex flex-nowrap flex-row gap-2 mb-2">
      {arraySeats.map((element) => {
        const divIndex = (rowIndex - 1) * length + element;
        const seatIndex = seatList.findIndex(
          (item) => item.Index === divIndex // compare seatIndex and div number
        );

        if (type === 1) {
          let status = "";
          // seat can be selected
          if (seatIndex !== -1) {
            status = "active";
            // seat have been selected
            const seatSelectedIndex = listDMeetingLine.findIndex(
              (item) =>
                item.LocationCode === seatList[seatIndex].Code &&
                item.LocationCode !== seatCode
            );
            if (seatSelectedIndex !== -1) {
              status = "selected";
            }
            if (seatList[seatIndex].Code === LocationCode) {
              status = "select";
            }
          }
          return (
            <SeatPicker
              key={element}
              status={status}
              seatItem={status !== "" ? seatList[seatIndex] : null}
              setItem={setItem}
            />
          );
        } else {
          const isActive = seatIndex !== -1;
          return (
            <Seat
              key={element}
              isActive={isActive}
              title={isActive ? seatList[seatIndex].Name : ""}
              index={divIndex}
              rowID={isActive ? seatList[seatIndex].RowID : null}
            />
          );
        }
      })}
    </div>
  );
}

export default SeatRow;
