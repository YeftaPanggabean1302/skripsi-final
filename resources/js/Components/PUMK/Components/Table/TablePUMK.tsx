import React from "react";

interface TableProps {
    linkAdd: string;
}

const test = (event) => {
    // console.log(event.target.value);
};

const TablePUMK = ({ linkAdd }: TableProps) => {
    return (
        <>
            {/* Filters */}
            <div className="row">
                <div className="col-3">
                    <div className="input-group">
                        <input
                            type="text"
                            id="input1-group2"
                            name="input1-group2"
                            placeholder="Pencarian data ..."
                            className="form-control"
                            onChange={test}
                        />
                        <div className="input-group-btn">
                            <button className="btn btn-primary">
                                <i className="fa fa-search"></i>
                            </button>
                        </div>
                    </div>
                </div>
                <div className="col-9 d-flex flex-row-reverse">
                    <a href={` ${linkAdd} `}>
                        <button
                            type="button"
                            className="btn btn-primary btn-sm"
                        >
                            <i className="fa fa-dot-circle-o"></i> Tambah Baru
                        </button>
                    </a>
                </div>
            </div>
            {/* Table goses here */}
            <div className="row"></div>
        </>
    );
};

export default TablePUMK;
