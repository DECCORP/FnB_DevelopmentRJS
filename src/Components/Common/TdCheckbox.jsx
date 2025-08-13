import * as IconsMd from "react-icons/md";

function TdCheckBox({ value }) {
  return (
    <td className="w-16 max-w-16">
      {parseInt(value) === 1 ? (
        <IconsMd.MdOutlineCheckBox
          className="m-auto"
          size={16}
          color="#1c00d4"
        />
      ) : (
        <IconsMd.MdOutlineCheckBoxOutlineBlank
          className="m-auto"
          size={16}
          color="#1c00d4"
        />
      )}
    </td>
  );
}

export default TdCheckBox;
