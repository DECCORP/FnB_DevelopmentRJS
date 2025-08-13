
class FileHelper {
    static RemoveTimeStamp(fileName) {
        let fileNameHandled = fileName.split('.');
        return [...fileNameHandled.slice(0,fileNameHandled.length-2), ...fileNameHandled.slice(-1)].join('.');
    }
}

export default FileHelper