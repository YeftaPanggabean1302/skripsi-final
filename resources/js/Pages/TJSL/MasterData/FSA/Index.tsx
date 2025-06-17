import React from "react";
import TableTJSL from "@/Components/TJSL/Components/Table/TableTJSL";
import TableTJSLPic from "@/Components/TJSL/Components/Table/TableTJSLPic";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { TableFSAColumns } from "@/Modules/TJSL/Data/Table";
<<<<<<< Updated upstream
<<<<<<< Updated upstream
import { usePage } from "@inertiajs/inertia-react";
=======
>>>>>>> Stashed changes
=======
>>>>>>> Stashed changes

const Index = () => {
    return (
        <MainTJSL
            header="Form Screening Awal"
            title="Daftar Form Screening Awal"
            secondTitle=""
            hasSecondTitle={false}
        >
            <TableTJSLPic
                showPicFilter={true}
                linkAdd={`${RouteTJSL.CreateFSA}`}
                linkDetail={`${RouteTJSL.DetailFSA}`}
                columns={TableFSAColumns}
                apiEndpoint={`${EndPointRouteTJSL.FSAList}`}
                yearFormatColumn={["tahun"]}
<<<<<<< Updated upstream
                dateFormatColumn={["tanggal_fsa"]}
=======
                dateFormatColumn={["tanggal_memo"]}
<<<<<<< Updated upstream
>>>>>>> Stashed changes
=======
>>>>>>> Stashed changes
                showButtonAdd={true}
                toCurrencyColumn={["jumlah_bantuan"]}
                picOptions={[]} // Provide appropriate value for picOptions as required by TableProps
                // disableButtonAdd={prop.disableButtonAdd}
            />
        </MainTJSL>
    );
};

export default Index;
