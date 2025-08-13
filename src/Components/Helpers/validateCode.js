export default function validateCode(code) {
    const regex = /^[a-zA-Z0-9]+$/;

    return regex.test(code);
}