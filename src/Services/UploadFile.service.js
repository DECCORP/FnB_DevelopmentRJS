import AccessData from "../AccessData/AccessData";

class UploadFileServices {
    // check exist single file
    static async getCountFile({ idsql,
        pwsql, filename }) {
        const response = await AccessData.GetDataTable(
            idsql,
            pwsql,
            `SELECT COUNT(*) fileCount FROM [Document Entry]
              WHERE [Attach File] = N'${filename}'`
        );

        return response.value[0][0].fileCount;
    }

    // check exist multiple file
    static async GetExistingFiles({ idsql, pwsql, files }) {
        // files=['abc.png', 'abx.jpg'];
        const response = await AccessData.GetDataTable(
            idsql,
            pwsql,
            `SELECT DISTINCT [Attach File] FROM [Document Entry]
              WHERE [Attach File] IN (${files.join(',')})`
        );

        return response.value[0]
    }
    static async UploadSingleFile({ idsql, pwsql, UploadFileLocation, file }) {
        const timeStamp = new Date().getTime();
        let fileExtension = file.name.split('.').pop();
        let fileName = file.name.slice(0, file.name.length - fileExtension.length - 1);
        //Concat filename with '.TtimeStamp'
        fileName += '.T' + timeStamp + '.' + fileExtension;

        const resultUpload = await AccessData.UploadFileServer(
            idsql,
            pwsql,
            UploadFileLocation,
            fileName,
            file.base64URL
        )
        if (resultUpload.value[0][0] !== "success") {
            throw new Error("Tải lên thất bại: " + resultUpload.value[0][0]);
        }
        else return fileName;
    }
    //is building
    // static async UploadMultipleFiles({ idsql, pwsql, FileLocation, files }) {
    //     return Promise.all(files.map(file => AccessData.UploadFileServer(
    //         idsql,
    //         pwsql,
    //         `${FileLocation}Files/`,
    //         file.name,
    //         file.base64URL
    //     )))
    // }
}

export default UploadFileServices