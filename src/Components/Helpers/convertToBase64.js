const convertToBase64 = (file) => {
    return new Promise((resolve, reject) => {
        let baseURL = "";
        let reader = new FileReader();

        reader.readAsDataURL(file);

        reader.onload = () => {
            baseURL = reader.result.split(";base64,")[1];
            resolve(baseURL);
        };

        reader.onerror = () => {
            reject(reader.error);
        };
    });
};

export default convertToBase64;