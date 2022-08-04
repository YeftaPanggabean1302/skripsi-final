import { IPaginateResponse } from "@Modules/Common";
import { TDataLocation } from "../Entity/Location";

export const TableColumn = [
    {
        title: "Nama",
        key: "name",
        dataIndex: "name",
        sorter: true,
    },
    {
        title: "Provinsi",
        key: "province",
        dataIndex: "province",
        sorter: true,
    },
    {
        title: "Kota",
        key: "city",
        dataIndex: "city",
        sorter: true,
    },
    {
        title: "Kecamatan",
        key: "distinct",
        dataIndex: "distinct",
        sorter: true,
    },
    {
        title: "Kode pos",
        key: "postal_code",
        dataIndex: "postal_code",
        sorter: true,
    },
    {
        title: "Tanggal dibuat",
        key: "created_at",
        dataIndex: "created_at",
        sorter: true,
    },
    {
        title: "Dibuat oleh",
        key: "created_by",
        dataIndex: "created_by",
        sorter: true,
    },
    {
        title: "Tanggal diperbarui",
        key: "updated_at",
        dataIndex: "updated_at",
        sorter: true,
    },
    {
        title: "Diperbarui oleh",
        key: "updated_by",
        dataIndex: "updated_by",
        sorter: true,
    },
    {
        title: "Tanggal dihapus",
        key: "deleted_at",
        dataIndex: "deleted_at",
        sorter: true,
    },
    {
        title: "Dihapus oleh",
        key: "deleted_by",
        dataIndex: "deleted_by",
        sorter: true,
    },
    {
        title: "Action",
        key: "action",
    },
];


export const DataDummy: IPaginateResponse<TDataLocation> = {
    meta: {
        page: 1,
        perPage: 10,
        total: 2,
        totalPage: 1
    },
    items: [
        {
            id: 1,
            name: 'kolom nama',
            city: 'medan',
            province: 'sumatera utara',
            distinct: 'tembung',
            postal_code: '20137',
            created_at: '121221112',
            created_by: 1,
            updated_at: '123232',
            updated_by: 23,
            deleted_at: null,
            deleted_by: null,
          },
          {
            id: 2,
            name: 'kolom nama 2',
            city: 'jakarta',
            province: 'jawa',
            distinct: 'tembung wfasdf',
            postal_code: '20137',
            created_at: '121221112',
            created_by: 1,
            updated_at: '123232',
            updated_by: 23,
            deleted_at: null,
            deleted_by: null,
          },
    ]
};