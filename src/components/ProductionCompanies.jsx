import React, { use } from 'react'
import { useId } from 'react';
import HorizontalSlider from "./HorizontalSlider";

function ProductionCompanies() {
    const company_logos = [
        "/vyyv4Gy9nPqAZKElPm2izLlEaVS.png",
        "/837VMM4wOkODc1idNxGT0KQJlej.png",
        "/vru2SssLX3FPhnKZGtYw00pVIS9.png",
        "/tyHnxjQJLH6h4iDQKhN5iqebWmX.png",
        "/6exxhPonOo0M995SAchY0ijpRao.png",
        "/ingPVoHnINIrFR7WHmYux1f5pES.png",
        "/jay6WcMgagAklUt7i9Euwj1pzTF.png",
        "/h0rjX5vjW5r8yEnUBStFarjcLT4.png",
        "/tuomPhY2UtuPTqqFnKMVHvSb724.png",
        "/1TjvGVDMYsj6JBxOAkUHpPEwLf7.png"
    ]
    const darkIndexes = [0, 2, 4, 6, 7, 8, 9];
    const bigIndexes = [4, 5, 6, 7];
    return (
        <HorizontalSlider width="w-17/20">
            {company_logos.map((path, index) => (
                <div key={index} className='flex items-center shrink-0 '>
                    {index !== 0 && (
                        <div className="desktop:mx-10 mx-7 border-gray-600 border-l border-r h-12 p-0.5"></div>
                    )}
                    <img src={`https://image.tmdb.org/t/p/w780${path}`} alt="" className={`desktop:h-12 h-8 max-w-[140px] object-contain ${darkIndexes.includes(index) ? "invert brightness-150" : ""} ${bigIndexes.includes(index) ? "h-18" : ""}`} />
                </div>
            ))}
        </HorizontalSlider>
    )
}

export default ProductionCompanies