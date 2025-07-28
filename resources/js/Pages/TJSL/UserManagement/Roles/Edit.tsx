import { CancelButton } from "@/Components/TJSL/Components/Buttons/CancelButton";
import { SubmitButton } from "@/Components/TJSL/Components/Buttons/SubmitButton";
import { CardForm } from "@/Components/TJSL/Components/Cards/CardForm";
import InputForm from "@/Components/TJSL/Components/Forms/InputForms";
import TableRoleList from "@/Components/TJSL/Components/Table/User/TableRoleList";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { usePage } from "@inertiajs/inertia-react";
import React, { useEffect, useState } from "react";

const Edit = () => {
    const { props } = usePage();
    const { role, permissionList, selectedPermissions } = props as any;

    const [roleName, setRoleName] = useState(role?.name || "");
    const [permissions, setPermissions] = useState<string[]>(
        selectedPermissions || [],
    );
    const [errors, setErrors] = useState<any>({});

    const handlePermissionChange = (perm: string) => {
        setPermissions((prev) =>
            prev.includes(perm)
                ? prev.filter((p) => p !== perm)
                : [...prev, perm],
        );
    };

    // Set field error for SubmitButton
    const setFieldError = (field: string, message: string) => {
        setErrors((prev: any) => ({
            ...prev,
            [field]: message,
        }));
    };

    // Prepare data for submit
    const submitData = {
        form: {
            roles: roleName,
        },
        permissions: permissions,
    };

    return (
        <MainTJSL
            header="Roles"
            title="Daftar Roles"
            secondTitle={["Lihat Detil Roles", "Edit Roles"]}
            titleLinks={[
                RouteTJSL.Roles,
                `${RouteTJSL.DetailRole}/${role?.id}`,
            ]}
        >
            <CardForm formTitle="Edit Roles">
                <div className="row">
                    <div className="col-5">
                        <InputForm
                            placeholder="Masukkan nama roles"
                            type="text"
                            label="Roles"
                            name="name" // changed from "roles" to "name"
                            value={roleName}
                            onChange={(val) =>
                                setRoleName(
                                    typeof val === "string" ? val : String(val),
                                )
                            }
                            required={true}
                            errorMessage={errors?.roles}
                        />
                    </div>
                </div>

                <div className="row mt-4">
                    <div className="col-12">
                        <TableRoleList
                            permissionList={permissionList}
                            selectedPermissions={permissions}
                            onPermissionChange={handlePermissionChange}
                        />
                    </div>
                </div>

                <div className="row justify-content-center mt-4">
                    <div className="col-12">
                        <div className="form-group">
                            <CancelButton />
                            <SubmitButton
                                data={submitData}
                                addClass="ml-2"
                                redirectUrl={RouteTJSL.Roles}
                                requiredFields={["roles"]}
                                url={`${EndPointRouteTJSL.RoleMasterUpdate}/${role?.id}`}
                                setFieldError={setFieldError}
                            />
                        </div>
                    </div>
                </div>
            </CardForm>
        </MainTJSL>
    );
};

export default Edit;
