function InputContainer({ children, type }) {
  let typeClass = "";

  switch (type) {
    case "filter":
      typeClass = "flex md:items-center min-w-80 mb-4 ";
      break;
    case "detail":
      typeClass = "flex md:items-end mb-0 w-1/4 py-1 max-[1099px]:w-1/3 max-[899px]:w-1/2 max-[499px]:w-full";
      break;
    case "detail2":
      typeClass = "flex md:items-end mb-2 w-1/3 py-1 max-[899px]:w-1/2 max-[499px]:w-full";
    case "detail1":
      typeClass = "flex md:items-end mb-1 w-1/3 py-1 max-[899px]:w-1/2 max-[499px]:w-full";
    break;
    case "detail11":
      typeClass = "flex md:items-end mb-0 w-1/3 py-0 max-[899px]:w-1/2 max-[499px]:w-full";
    break;
    case "file":
      typeClass = "flex md:flex w-full mb-4 items-center";
      break;
    case "detail3":
      typeClass = "flex flex-wrap md:flex md:items-end w-full mb-4";
      break;
      case "RowInput":
      typeClass = "div2";
      break;
    case "detail50P":
      typeClass = "flex flex-row flex-wrap mb-4 w-1/2 max-[499px]:w-full";
      break;
    default:
      typeClass = "flex flex-row flex-wrap mb-4 w-full";
  }

  return <div className={`${typeClass}`}>{children}</div>;
}
export default InputContainer;
