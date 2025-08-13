import {MdOutlineCheckBoxOutlineBlank} from "react-icons/md";
import { IoMdCheckbox  } from "react-icons/io";
function Checkbox({ value, onChange }) {
  return (
    <>
      {parseInt(value) === 1 ? (
        <IoMdCheckbox
          size={20}
          color="#07008a"
          className="cursor-pointer"
          onClick={onChange}
        />
      ) : (
        <MdOutlineCheckBoxOutlineBlank
          size={20}
          color="#07008a"
          className="cursor-pointer"
          onClick={onChange}
        />
      )}
    </>
  );
}

export default Checkbox;
