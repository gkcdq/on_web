import { useState } from "react";

interface SERV_Buton {
    bool: boolean;
    setBool: (value: boolean) => void;
    apiUrl: string;
}

export function SERVER_Buton({ bool, setBool, apiUrl }: SERV_Buton) {
    const [data, setData] = useState("");

    const show_serv_message = () => {
        setBool(!bool);
        if (!bool) 
        {
            fetch(`${apiUrl}/api/hello`)
                .then((res) => res.json())
                .then((json) => {
                    setData(json.message);
                })
                .catch((error) => console.log("Erreur Fetch:", error));
        }
    };

    return (
        <>
            <button onClick={show_serv_message}>
                {bool ? "on" : "off"}
            </button>
            {bool && data && (
                <p style={{ color: 'white', marginTop: '10px' }}>
                    {data}
                </p>
            )}
        </>
    );
}
