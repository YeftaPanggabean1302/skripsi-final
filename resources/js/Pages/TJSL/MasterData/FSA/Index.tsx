import React from "react";
import TableTJSL from "@/Components/TJSL/Components/Table/TableTJSL";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { TableFSAColumns} from "@/Modules/TJSL/Data/Table";

const Index = (prop) => {
    return (
        <MainTJSL
            header="Form Survei Awal"
            title="Daftar form Survei Awal"
            secondTitle=""
            hasSecondTitle={false}
        >
            <TableTJSL
                linkAdd={`${RouteTJSL.CreateFSA}`}
                linkDetail={`${RouteTJSL.DetailFSA}`}
                columns={TableFSAColumns}
                apiEndpoint={`${EndPointRouteTJSL.FSAList}`}
                yearFormatColumn={["tahun"]}
                dateFormatColumn={["tanggal_memo"]}
                // showButtonAdd={PermissionCheck([
                //     PermissionPUMK.pumkKalkulatorEkonomiCreate.toString(),
                // ])}
                showButtonAdd={true}
                disableButtonAdd={prop.disableButtonAdd}
            />
        </MainTJSL>
    );
};

export default Index;
