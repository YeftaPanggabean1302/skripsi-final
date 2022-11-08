export const templateVariables = [
    {
        name: "{{request_number}}",
        description: "Nomor permintaan",
    },
    {
        name: "{{request_status}}",
        description: "Status permintaan",
    },
    {
        name: "{{request_name}}",
        description: "Nama pembuat permintaan",
    },
    {
        name: "{{request_type}}",
        description: "Tipe permintaan",
    },
    {
        name: "{{link}}",
        description: "Link detail permintaan (menggunakan elemen html)",
    },
    {
        name: "{{link_original}}",
        description: "Link detail permintaan (tanpa menggunakan elemen html)",
    },
];

export const excludeWhatsappVariables = ["{{link}}"];
