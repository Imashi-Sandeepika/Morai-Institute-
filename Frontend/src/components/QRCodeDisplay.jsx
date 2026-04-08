import React from "react";
import { Download, Copy } from "lucide-react";
import { toast } from "react-toastify";

const QRCodeDisplay = ({ qrCodeData, studentId, studentName, compact = false }) => {
  const handleDownload = () => {
    if (!qrCodeData) {
      toast.error("QR code not available");
      return;
    }

    const link = document.createElement("a");
    link.href = qrCodeData;
    link.download = `${studentName}-${studentId}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("QR code downloaded successfully");
  };

  const handleCopyQRCode = async () => {
    if (!qrCodeData) {
      toast.error("QR code not available");
      return;
    }

    try {
      await navigator.clipboard.writeText(qrCodeData);
      toast.success("QR code copied to clipboard");
    } catch (err) {
      toast.error("Failed to copy QR code");
    }
  };

  if (!qrCodeData) {
    return (
      <div className="flex items-center justify-center p-6 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
        <p className="text-gray-500 text-sm font-semibold">
          QR code generating...
        </p>
      </div>
    );
  }

  // Compact mode: smaller, no tip, minimal buttons
  if (compact) {
    return (
      <div className="space-y-2">
        <div className="bg-white p-4 rounded-xl border-2 border-gray-100 flex justify-center">
          <img
            src={qrCodeData}
            alt={`${studentName}'s QR Code`}
            className="w-32 h-32 object-contain"
          />
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleDownload}
            className="flex-1 flex items-center justify-center gap-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-3 rounded-lg transition-all text-sm"
          >
            <Download size={14} />
            Download
          </button>
          <button
            onClick={handleCopyQRCode}
            className="flex-1 flex items-center justify-center gap-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-2 px-3 rounded-lg transition-all text-sm"
          >
            <Copy size={14} />
            Copy
          </button>
        </div>
      </div>
    );
  }

  // Full mode: larger QR code with tip
  return (
    <div className="space-y-4">
      <div className="bg-white p-8 rounded-2xl border-2 border-gray-100 flex justify-center">
        <img
          src={qrCodeData}
          alt={`${studentName}'s QR Code`}
          className="w-64 h-64 object-contain"
        />
      </div>

      <div className="flex gap-3">
        <button
          onClick={handleDownload}
          className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-xl transition-all"
        >
          <Download size={18} />
          Download
        </button>
        <button
          onClick={handleCopyQRCode}
          className="flex-1 flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-3 px-4 rounded-xl transition-all"
        >
          <Copy size={18} />
          Copy
        </button>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <p className="text-blue-700 text-sm font-semibold">
          💡 Tip: This QR code can be used to mark attendance and record payments.
        </p>
      </div>
    </div>
  );
};

export default QRCodeDisplay;
