export const isExistCode = (code, listCode) => {
    // code: giá trị cần check
    // listCode: mảng chứa các giá trị code đang  tồn tại
    return listCode.findIndex((item) => item === code) !== -1;
};

export const isFileExtensionAllowed = (allowExtendFile, filename) => {
    return allowExtendFile.includes(filename.split(".").pop());
}