import React, { useState, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useUploadProof } from '../hooks';

const Payment: React.FC = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const bookingId = searchParams.get('bookingId');
    const uploadProof = useUploadProof();

    const [file, setFile] = useState<File | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const preventDefaults = (e: React.DragEvent | React.ChangeEvent) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const handleDragOver = (e: React.DragEvent) => {
        preventDefaults(e);
        setIsDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent) => {
        preventDefaults(e);
        setIsDragging(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        preventDefaults(e);
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            validateAndSetFile(e.dataTransfer.files[0]);
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            validateAndSetFile(e.target.files[0]);
        }
    };

    const validateAndSetFile = (uploadedFile: File) => {
        if (!uploadedFile.type.match('image/jpeg') && !uploadedFile.type.match('image/png')) {
            alert('Hanya file JPG dan PNG yang didukung.');
            return;
        }

        if (uploadedFile.size > 5242880) {
            alert('Ukuran file maksimal 5MB.');
            return;
        }

        setFile(uploadedFile);
    };

    const clearFile = () => {
        setFile(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-background text-on-background">
            <header className="w-full bg-surface/90 backdrop-blur-md sticky top-0 z-50 border-b border-outline-variant/30 px-lg py-md">
                <div className="max-w-container-max mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-sm cursor-pointer" onClick={() => navigate(-1)}>
                        <span className="material-symbols-outlined text-primary">arrow_back</span>
                        <span className="font-label-bold text-label-bold text-on-surface">Kembali</span>
                    </div>
                    <div className="font-headline-md text-headline-md text-primary">Assayed Minisoccer</div>
                    <div className="w-8"></div>
                </div>
            </header>

            <main className="flex-grow flex items-center justify-center py-xl px-md sm:px-lg">
                <div className="w-full max-w-2xl bg-surface-container-lowest rounded-xl shadow-lg border border-outline-variant/50 overflow-hidden">
                    <div className="bg-primary-container p-lg text-on-primary-container text-center">
                        <h1 className="font-headline-md text-headline-md mb-xs uppercase">Pembayaran Booking</h1>
                        <p className="font-body-md text-body-md opacity-90">Selesaikan pembayaran untuk mengonfirmasi jadwal Anda.</p>
                    </div>

                    <div className="p-lg sm:p-xl space-y-xl">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
                            <div className="bg-surface rounded-lg p-md border border-outline-variant/30 flex flex-col items-center justify-center text-center">
                                <span className="material-symbols-outlined text-[48px] text-surface-tint mb-sm">account_balance</span>
                                <h3 className="font-headline-md text-[20px] text-on-surface mb-xs uppercase">Bank Transfer</h3>
                                <p className="font-body-md text-body-md text-on-surface-variant">BCA</p>
                                <div className="mt-sm bg-surface-variant px-md py-sm rounded-md w-full">
                                    <p className="font-headline-md text-headline-md text-surface-tint tracking-wider">123-456-789</p>
                                    <p className="font-label-sm text-label-sm text-on-surface-variant uppercase mt-xs">a.n Assayed</p>
                                </div>
                            </div>

                            <div className="bg-surface rounded-lg p-md border border-outline-variant/30 flex flex-col items-center justify-center">
                                <h3 className="font-headline-md text-[20px] text-on-surface mb-md uppercase">Scan QRIS</h3>
                                <div className="w-32 h-32 bg-white p-2 rounded-lg border border-outline-variant/50 relative overflow-hidden">
                                    <img alt="QRIS Code" className="w-full h-full object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdEptJ6TQ1hivz4RXQTsz76YgkcNTl2BrMtoUL-2j4Qvk-Ndgb6rSey6esoipAIrCWgqGsBtr1LyXsOkbT1BC0cCwb-dCPgaM5jcPcARcLFCN5HCUdneiLRIhOmgwHkxwvIoCokot0GkmUf40XbdfmmJoROHSWVFS25_dWQ55SBBCxJtVkoSQ-DYOoUoxR-DkHlp5vAsrPmQh3zLLtWw35SDhNqZMjUI97_cqUUyBOag0snpX4udDBnA" />
                                </div>
                            </div>
                        </div>

                        <div className="border-t border-outline-variant/30"></div>

                        <div>
                            <h3 className="font-headline-md text-[20px] text-on-surface mb-sm uppercase">Upload Bukti Pembayaran</h3>
                            <p className="font-body-md text-body-md text-on-surface-variant mb-md">Format yang didukung: JPG, PNG. Maksimal ukuran file: 5MB.</p>

                            {!file ? (
                                <div
                                    className={`border-2 border-dashed transition-colors bg-surface-container rounded-lg p-xl flex flex-col items-center justify-center cursor-pointer group ${isDragging ? 'border-surface-tint bg-primary-container/10' : 'border-outline-variant hover:border-surface-tint'}`}
                                    onDragEnter={(e) => { preventDefaults(e); setIsDragging(true); }}
                                    onDragOver={handleDragOver}
                                    onDragLeave={handleDragLeave}
                                    onDrop={handleDrop}
                                    onClick={() => fileInputRef.current?.click()}
                                >
                                    <div className="w-16 h-16 rounded-full bg-primary-container/20 flex items-center justify-center mb-md group-hover:scale-110 transition-transform duration-300">
                                        <span className="material-symbols-outlined text-surface-tint text-[32px]">cloud_upload</span>
                                    </div>
                                    <p className="font-headline-md text-[20px] text-on-surface mb-xs text-center uppercase">Tarik & Letakkan file di sini</p>
                                    <p className="font-body-md text-body-md text-on-surface-variant text-center mb-md">atau</p>
                                    <button
                                        className="bg-secondary-container text-on-secondary-container font-label-bold text-label-bold px-lg py-sm rounded-lg hover:bg-secondary-container/80 transition-colors"
                                        onClick={(e) => { e.stopPropagation(); fileInputRef.current?.click(); }}
                                        type="button"
                                    >
                                        Pilih File
                                    </button>
                                    <input
                                        ref={fileInputRef}
                                        accept="image/jpeg, image/png"
                                        className="hidden"
                                        type="file"
                                        onChange={handleFileChange}
                                    />
                                </div>
                            ) : (
                                <div className="mt-md p-md bg-surface border border-outline-variant/30 rounded-lg flex items-center justify-between">
                                    <div className="flex items-center gap-md">
                                        <span className="material-symbols-outlined text-surface-tint">image</span>
                                        <div>
                                            <p className="font-label-bold text-label-bold text-on-surface">{file.name}</p>
                                            <p className="font-label-sm text-label-sm text-on-surface-variant">{(file.size / (1024 * 1024)).toFixed(2)} MB</p>
                                        </div>
                                    </div>
                                    <button
                                        className="text-error hover:bg-error-container/50 p-sm rounded-full transition-colors"
                                        onClick={clearFile}
                                        type="button"
                                    >
                                        <span className="material-symbols-outlined">delete</span>
                                    </button>
                                </div>
                            )}
                        </div>

                        <button
                            className="w-full bg-primary text-on-primary font-label-bold text-label-bold uppercase py-md rounded-lg hover:bg-primary/90 shadow-md hover:shadow-lg transition-all duration-300 active:scale-95 flex justify-center items-center gap-sm disabled:opacity-50"
                            type="button"
                            disabled={!file || !bookingId || uploadProof.isPending}
                            onClick={() => {
                                if (bookingId && file) {
                                    uploadProof.mutate({ bookingId, file }, {
                                        onSuccess: () => navigate(`/success?bookingId=${bookingId}`)
                                    });
                                }
                            }}
                        >
                            {uploadProof.isPending ? 'Mengunggah...' : 'Kirim Bukti Pembayaran'}
                            <span className="material-symbols-outlined text-[20px]">send</span>
                        </button>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Payment;
