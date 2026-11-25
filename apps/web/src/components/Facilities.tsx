import React from 'react';

const Facilities: React.FC = () => {
    return (
        <section className="w-full py-xl md:py-[80px] bg-background px-lg" id="facilities">
            <div className="max-w-container-max mx-auto flex flex-col gap-xl">
                <div className="flex flex-col gap-sm items-center text-center max-w-2xl mx-auto">
                    <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-background">Standar Profesional</h2>
                    <p className="font-body-md text-body-md text-on-surface-variant">Fasilitas unggulan untuk mendukung performa terbaik tim Anda di atas lapangan.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
                    {/* Facility Card 1 */}
                    <div className="group bg-surface-container border border-surface-variant rounded-xl p-lg flex flex-col gap-md shadow-sm hover:shadow-[0_10px_15px_-3px_rgba(195,244,0,0.1)] transition-all duration-300 hover:-translate-y-1 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-primary-fixed transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
                        <div className="w-12 h-12 rounded-lg bg-primary-container/10 flex items-center justify-center text-primary-fixed">
                            <span className="material-symbols-outlined text-[28px]" data-icon="grass" data-weight="fill">grass</span>
                        </div>
                        <div className="flex flex-col gap-xs">
                            <h3 className="font-headline-md text-headline-md text-on-background">Rumput Sintetis Premium</h3>
                            <p className="font-body-md text-body-md text-on-surface-variant">Standar FIFA dengan rubber granules untuk pantulan bola sempurna dan meminimalisir cedera.</p>
                        </div>
                    </div>

                    {/* Facility Card 2 */}
                    <div className="group bg-surface-container border border-surface-variant rounded-xl p-lg flex flex-col gap-md shadow-sm hover:shadow-[0_10px_15px_-3px_rgba(195,244,0,0.1)] transition-all duration-300 hover:-translate-y-1 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-primary-fixed transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
                        <div className="w-12 h-12 rounded-lg bg-primary-container/10 flex items-center justify-center text-primary-fixed">
                            <span className="material-symbols-outlined text-[28px]" data-icon="lightbulb" data-weight="fill">lightbulb</span>
                        </div>
                        <div className="flex flex-col gap-xs">
                            <h3 className="font-headline-md text-headline-md text-on-background">Pencahayaan LED</h3>
                            <p className="font-body-md text-body-md text-on-surface-variant">Sistem tata cahaya merata tanpa bayangan, ideal untuk pertandingan malam hari.</p>
                        </div>
                    </div>

                    {/* Facility Card 3 */}
                    <div className="group bg-surface-container border border-surface-variant rounded-xl p-lg flex flex-col gap-md shadow-sm hover:shadow-[0_10px_15px_-3px_rgba(195,244,0,0.1)] transition-all duration-300 hover:-translate-y-1 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-primary-fixed transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
                        <div className="w-12 h-12 rounded-lg bg-primary-container/10 flex items-center justify-center text-primary-fixed">
                            <span className="material-symbols-outlined text-[28px]" data-icon="local_parking" data-weight="fill">local_parking</span>
                        </div>
                        <div className="flex flex-col gap-xs">
                            <h3 className="font-headline-md text-headline-md text-on-background">Area Parkir Luas</h3>
                            <p className="font-body-md text-body-md text-on-surface-variant">Kapasitas parkir memadai untuk mobil dan motor dengan sistem keamanan 24 jam.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Facilities;
