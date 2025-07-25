import React from "react";

type Props = {
    permissionList: Record<string, string[]>;
    selectedPermissions: string[];
    onPermissionChange: (permission: string) => void;
};

const TableRoleList: React.FC<Props> = ({
    permissionList,
    selectedPermissions,
    onPermissionChange,
}) => {
    return (
        <div
            className="table-responsive"
            style={{
                borderRadius: "12px",
                overflow: "hidden",
            }}
        >
            <table
                className="table table-bordered"
                style={{
                    background: "#f8fafc",
                    marginBottom: 0,
                }}
            >
                <thead>
                    <tr
                        style={{
                            background: "#e3edf7",
                            borderTopLeftRadius: "12px",
                            borderTopRightRadius: "12px",
                        }}
                        className="fs-9"
                    >
                        <th style={{ width: "25%" }}>Modul</th>
                        <th>Akses</th>
                    </tr>
                </thead>
                <tbody>
                    {Object.entries(permissionList).map(
                        ([module, permissions], idx, arr) => (
                            <tr key={module} className="fs-9">
                                <td
                                    style={{
                                        verticalAlign: "top",
                                        width: "25%",
                                    }}
                                >
                                    {module}
                                </td>
                                <td>
                                    <div className="row">
                                        {/* Split permissions into two columns */}
                                        <div className="col-6">
                                            {permissions
                                                .filter(
                                                    (_, idx) =>
                                                        idx <
                                                        Math.ceil(
                                                            permissions.length /
                                                                2,
                                                        ),
                                                )
                                                .map((perm) => (
                                                    <div
                                                        className="form-check mb-2"
                                                        key={perm}
                                                    >
                                                        <input
                                                            className="form-check-input"
                                                            type="checkbox"
                                                            id={`${module}-${perm}`}
                                                            checked={selectedPermissions.includes(
                                                                perm,
                                                            )}
                                                            onChange={() =>
                                                                onPermissionChange(
                                                                    perm,
                                                                )
                                                            }
                                                        />
                                                        <label
                                                            className="form-check-label"
                                                            htmlFor={`${module}-${perm}`}
                                                            style={{
                                                                fontWeight: 400,
                                                            }}
                                                        >
                                                            {perm.replace(
                                                                /_/g,
                                                                " ",
                                                            )}
                                                        </label>
                                                    </div>
                                                ))}
                                        </div>
                                        <div className="col-6">
                                            {permissions
                                                .filter(
                                                    (_, idx) =>
                                                        idx >=
                                                        Math.ceil(
                                                            permissions.length /
                                                                2,
                                                        ),
                                                )
                                                .map((perm) => (
                                                    <div
                                                        className="form-check mb-2"
                                                        key={perm}
                                                    >
                                                        <input
                                                            className="form-check-input"
                                                            type="checkbox"
                                                            id={`${module}-${perm}-2`}
                                                            checked={selectedPermissions.includes(
                                                                perm,
                                                            )}
                                                            onChange={() =>
                                                                onPermissionChange(
                                                                    perm,
                                                                )
                                                            }
                                                        />
                                                        <label
                                                            className="form-check-label"
                                                            htmlFor={`${module}-${perm}-2`}
                                                            style={{
                                                                fontWeight: 400,
                                                            }}
                                                        >
                                                            {perm.replace(
                                                                /_/g,
                                                                " ",
                                                            )}
                                                        </label>
                                                    </div>
                                                ))}
                                        </div>
                                    </div>
                                </td>
                            </tr>
                        ),
                    )}
                </tbody>
            </table>
        </div>
    );
};
export default TableRoleList;
