import React, { useEffect, useRef } from "react";
import { AiOutlineCheckCircle, AiOutlineCloudUpload } from "react-icons/ai";
import { MdClear } from "react-icons/md";
import { isFileExtensionAllowed } from "../Helpers/validateForm";
import convertToBase64 from "../Helpers/convertToBase64";
import { RiAttachment2 } from "react-icons/ri";
import { useAppContext } from "../../Context/AppProvider";

const DragNDrop = ({
  type,
  setFiles,
  files = [],
  resetTrigger,
  multiple = false,
}) => {
  const inputRef = useRef();
  const { setNotic } = useAppContext();

  const handleClick = () => {
    inputRef.current.click();
  };

  const validateFile = (file) => {
    if (file.size > 26214400) {
      setNotic({
        result: "error",
        message: `Tệp tin ${file.name} vượt quá 25Mb`,
      });
      return false;
    }
    if (
      type === "image" &&
      !isFileExtensionAllowed(["png", "jpg", "jpeg"], file.name)
    ) {
      setNotic({
        result: "error",
        message:
          'Tệp ảnh không đúng định dạng. Chấp nhận tệp "png, jpg, jpeg".',
      });
      return false;
    }

    return true;
  };

  const handleFile = (fileList, multiple) => {
    if (multiple) {
      // let isValid = true;
      // for (let file of fileList) {
      //   if (!validateFile(file)) {
      //     isValid = false;
      //     break;
      //   }
      // }
      // if (!isValid) return;
      // Promise.all(
      //   fileList.map((file) => {
      //     return convertToBase64(file);
      //   })
      // )
      //   .then((result) => {
      //     const fileObjs = result.map((base64, index) => ({
      //       base64URL: base64,
      //       name: fileList[index].name,
      //     }));
      //     setFiles((pre) => [...pre, ...fileObjs]);
      //   })
      //   .catch((err) => {
      //     setNotic({
      //       result: "error",
      //       message: "Tệp tin lỗi!!!" + err.message,
      //     });
      //   });
    } else {
      const file = fileList[0];
      if (!validateFile(file)) return;

      convertToBase64(file)
        .then((result) => {
          const fileObj = {
            base64URL: result,
            name: file.name,
          };
          setFiles([fileObj]);
        })
        .catch((err) => {
          setNotic({
            result: "error",
            message: "Tệp tin lỗi!!! " + err.message,
          });
        });
    }
  };

  const handleChange = (e) => {
    const fileList = e.target.files;
    handleFile(Array.from(fileList), multiple);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    const droppedFiles = event.dataTransfer.files;
    if (droppedFiles.length > 0) {
      const newFiles = Array.from(droppedFiles);
      handleFile(newFiles, multiple);
    }
  };

  const handleRemoveFile = (index) => {
    //remove
    setFiles((prevFiles) => prevFiles.filter((_, i) => i !== index));
  };

  const handleReset = () => {
    if (inputRef.current) {
      inputRef.current.value = "";
      inputRef.current.type = "text";
      inputRef.current.type = "file";
    }
  };

  useEffect(() => {
    handleReset();
  }, [resetTrigger]);

  return (
    <>
      <section className="bg-[#fff] border rounded-lg" onClick={handleClick}>
        <div
          className={`h-36 hover:border-blue-500 border-2 bg-gray-200 p-2 flex flex-col items-center justify-center relative rounded-lg cursor-pointer ${
            files.length > 0 ? "border-green-500" : ""
          }`}
          onDrop={handleDrop}
          onDragOver={(event) => event.preventDefault()}
        >
          <>
            <div className="flex items-center mb-4">
              <AiOutlineCloudUpload className="mr-4" size={36} />
              <div>
                <p className="font-bold">
                  Click hoặc kéo thả tệp bạn muốn tải lên tại đây
                </p>
                <p>Giới hạn 25MB</p>
              </div>
            </div>
          </>
        </div>
      </section>

      <div className="my-2">
        {files.length > 0 && (
          <div className="flex flex-col gap-2 w-full">
            <div>
              {files.map((item, index) => {
                return (
                  <div
                    className="my-1 flex justify-between items-center p-2 border rounded-lg"
                    key={index}
                  >
                    <div className="flex items-center gap-1 flex-1 font-semibold">
                      <RiAttachment2 />
                      <span>{item.name}</span>
                    </div>
                    <div className="cursor-pointer">
                      <MdClear
                        className="text-gray-700 hover:text-red-500"
                        size={16}
                        onClick={() => handleRemoveFile(index)}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {files.length > 0 && (
          <div className="mt-2 flex justify-center items-center text-green-500">
            <AiOutlineCheckCircle
              style={{ color: "#6DC24B", marginRight: 1 }}
            />
            <p className="font-bold">{files.length} tệp tin đã được chọn</p>
          </div>
        )}
      </div>
      <input
        type="file"
        hidden
        ref={inputRef}
        onChange={handleChange}
        multiple={multiple}
      />
    </>
  );
};

export default DragNDrop;
