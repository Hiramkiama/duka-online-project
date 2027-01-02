import QRCode from "qrcode";

export const generateQRCode = async (ticketCode) => {
    try {
        const qrCode = await QRCode.toDataURL(ticketCode);

        return qrCode;
    } catch (error) {
        throw new Error("Failed to generate QR code");
    }
};