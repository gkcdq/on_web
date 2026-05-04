import { useEffect, useState } from "react";

export function RaimbowMode() {
    const [rainbow, setRainbow] = useState(false);

    useEffect(() => {
        if (rainbow)
        {
            document.body.classList.add('rainbow-theme');
        }
        else
        {
            document.body.classList.remove('rainbow-theme');
        }
    }, [rainbow])

    return (
        <button
            onClick={() => setRainbow(!rainbow)} className="theme-toggle-btn">
            {rainbow ? 'rainbow' : 'normal'}
        </button>
    )
}