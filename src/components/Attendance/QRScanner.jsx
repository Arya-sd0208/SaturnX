import React, { useEffect, useRef, useState } from "react";
import { Html5Qrcode, Html5QrcodeSupportedFormats } from "html5-qrcode";

const QRScanner = ({ onResult, onError, onClose }) => {
    const scannerRef = useRef(null);
    const [scanning, setScanning] = useState(false);
    const [cameras, setCameras] = useState([]);
    const [cameraId, setCameraId] = useState("");
    const [lastResult, setLastResult] = useState("");

    useEffect(() => {
        const id = "qr-reader";
        const html5QrCode = new Html5Qrcode(id, {
            formatsToSupport: [Html5QrcodeSupportedFormats.QR_CODE],
            verbose: false,
        });
        scannerRef.current = html5QrCode;

        // List cameras (stays on your site; no redirects)
        Html5Qrcode.getCameras()
            .then((devices) => {
                setCameras(devices || []);
                const backCam = devices?.find(d =>
                    /back|rear|environment/i.test(d.label)
                );
                setCameraId(backCam?.id || devices?.[0]?.id || "");
            })
            .catch((e) => {
                onError?.(e);
                console.error("Camera enumeration failed:", e);
            });

        return () => {
            // Clean up on unmount
            stopScanning();
            html5QrCode.clear().catch(() => { });
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const startScanning = async () => {
        if (!scannerRef.current || !cameraId) return;
        try {
            await scannerRef.current.start(
                { deviceId: { exact: cameraId } },
                { fps: 10, qrbox: 280 },
                (decodedText) => {
                    // NO REDIRECTS — just data back to you
                    setLastResult(decodedText);
                    onResult?.(decodedText);
                },
                (errMsg) => {
                    // Scan errors are noisy; keep silent or forward if needed
                    // onError?.(errMsg);
                }
            );
            setScanning(true);
        } catch (e) {
            onError?.(e);
            console.error("Failed to start scanning:", e);
        }
    };

    const stopScanning = async () => {
        if (scannerRef.current?.isScanning) {
            try {
                await scannerRef.current.stop();
            } catch { }
        }
        setScanning(false);
    };

    return (
        <div className="mx-auto p-4 rounded-2xl shadow-md border w-100 -ml-56 mb-10 h-110 bg-black">
            <div className="flex items-center justify-between mb-3">
                <h2 className="text-lg font-semibold text-white">QR Scanner</h2>
                <button
                    onClick={onClose}
                    className="px-3 py-1 rounded-lg border hover:bg-gray-50 hover:text-black hover:bg-white text-white"
                >
                    Close
                </button>
            </div>

            <div className="mb-3">
                <label className="block text-sm font-medium mb-1 text-white">Camera</label>
                {/* <select
                    className="w-full border rounded-lg p-2"
                    value={cameraId}
                    onChange={(e) => setCameraId(e.target.value)}
                    disabled={scanning}
                > */}
                    {/* {cameras.length === 0 && <option value="">No camera found</option>}
                    {cameras.map((c) => (
                        <option key={c.id} value={c.id}>
                            {c.label || c.id}
                        </option>
                    ))} */}
                {/* </select> */}
            </div>

            <div id="qr-reader" className="rounded-xl overflow-hidden border" style={{ width: "100%", height: "60%" }} />

            <div className="flex gap-2 mt-3">
                {!scanning ? (
                    <button
                        onClick={startScanning}
                        disabled={!cameraId}
                        className="px-4 py-2 rounded-xl border hover:text-black hover:bg-white disabled:opacity-50 text-white"
                    >
                        Start
                    </button>
                ) : (
                    <button
                        onClick={stopScanning}
                        className="px-4 py-2 rounded-xl border hover:text-black hover:bg-white text-white"
                    >
                        Stop
                    </button>
                )}
                {lastResult && (
                    <>
                        <button
                            onClick={() => navigator.clipboard.writeText(lastResult)}
                            className="px-4 py-2 rounded-xl border hover:bg-gray-50 text-white hover:text-black hover:bg-white"
                        >
                            Copy Result
                        </button>
                        {/* Optional: “Open” button that the USER controls (still no auto-redirect) */}
                        <button
                            onClick={() => {
                                try {
                                    const u = new URL(lastResult);
                                    window.open(u.href, "_blank", "noopener,noreferrer");
                                } catch {
                                    alert("Result is not a URL.");
                                }
                            }}
                            className="px-4 py-2 rounded-xl border hover:bg-gray-50 text-white hover:text-black hover:bg-white"
                        >
                            Open (optional)
                        </button>
                    </>
                )}
            </div>

            <div className="mt-3 text-sm break-all text-white">
                <span className="font-medium text-white ">Last result:</span>{" "}
                {lastResult || "—"}
            </div>
        </div>
    );
};

export default QRScanner;
